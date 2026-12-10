# 死ンキングNight（遺小説 プロトタイプ）

C7チームの展示「遺小説」を、展示会場で「読む → 書く → 持ち帰る」まで体験できる静的Webアプリ。
仕様: `死ンキングNight プロトタイプ仕様書`（Vite + React + TypeScript / localStorage で完結）。

## 使い方
```bash
npm install
npm run dev      # 開発
npm run build    # 本番ビルド
```

## 構成
- `src/data/prompts.json` … 視点・時間・舞台の選択肢、問い5つ、最後の問い、書き出しのヒント（コード不要で編集可）
- `src/data/seed.json` … 見本作品（現在の3作品は仮の文章。文章担当が差し替える）
- `/#/admin` … スタッフ確認画面（簡易パスコードは `src/pages/Admin.tsx` の `PASSCODE`、初期値 `c7staff`）

## 画面
S1 トップ / S2 一覧 / S3 閲覧 / S4 設定 / S5 問いかけ / S6 執筆 / S7 完成・最後の問い / S8 持ち帰り・公開

公開一覧の表示条件: `isSeed || (isPublic && isApproved)`。公開は初期値オフ。最後の一行（actionNote）は公開されない。
