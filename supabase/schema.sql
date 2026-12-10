-- Supabase の SQL Editor に貼って実行する。
-- 公開申請された作品だけを置く。最後の一行（actionNote）は送らない＝保存しない。
create table if not exists public.works (
  id uuid primary key,
  title text not null,
  pov text not null,
  time_after text not null,
  place text not null,
  body text not null,
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.works enable row level security;

-- 一般ユーザー(anon)は「承認済み」だけ読める。直接の書き込み・更新・削除は不可。
grant select on public.works to anon;  -- 「自動付与」をオフにしている場合に必要
drop policy if exists "read approved" on public.works;
create policy "read approved" on public.works for select to anon using (is_approved);

-- 管理用パスコード（ここを自分の値に変えてから実行すること）
create table if not exists public.admin_secret (pass text not null);
alter table public.admin_secret enable row level security;  -- ポリシー無し = anonから見えない
delete from public.admin_secret;
insert into public.admin_secret values ('CHANGE_ME');

-- 公開申請（is_approved は常に false で入る）
create or replace function public.submit_work(p_id uuid, p_title text, p_pov text, p_time text, p_place text, p_body text)
returns void language sql security definer set search_path = public as $$
  insert into works(id,title,pov,time_after,place,body)
  values (p_id, left(p_title,100), left(p_pov,100), left(p_time,20), left(p_place,100), left(p_body,5000))
  on conflict (id) do nothing;
$$;

-- 取り下げ（未承認のものだけ）
create or replace function public.withdraw_work(p_id uuid)
returns void language sql security definer set search_path = public as $$
  delete from works where id = p_id and not is_approved;
$$;

-- スタッフ用：未確認一覧／承認・非表示
create or replace function public.admin_pending(p_pass text)
returns setof works language plpgsql security definer set search_path = public as $$
begin
  if p_pass is distinct from (select pass from admin_secret limit 1) then raise exception 'forbidden'; end if;
  return query select * from works where not is_approved order by created_at;
end $$;

create or replace function public.admin_decide(p_pass text, p_id uuid, p_approve boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_pass is distinct from (select pass from admin_secret limit 1) then raise exception 'forbidden'; end if;
  if p_approve then update works set is_approved = true where id = p_id;
  else delete from works where id = p_id; end if;
end $$;

revoke all on function public.admin_pending(text), public.admin_decide(text,uuid,boolean) from public;
grant execute on function public.submit_work(uuid,text,text,text,text,text),
  public.withdraw_work(uuid), public.admin_pending(text), public.admin_decide(text,uuid,boolean) to anon;
