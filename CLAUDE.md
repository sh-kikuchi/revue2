# CLAUDE.md

Re:Vue — Web の技術を作りながら覚えるための個人サイト (Nuxt 4 / SSG / Netlify)。
ユーザーとは日本語で話す。コードのコメントと文書も日本語で書く (コミットメッセージだけ英語)。

## 最初に読むもの

- 原則と規約: @Doc/constitution.md
- 文書の目次と課題の進め方: [Doc/README.md](Doc/README.md)
- 課題の一覧: [Doc/backlog.md](Doc/backlog.md)

## コマンド

```bash
npm run dev                          # 開発サーバー http://localhost:3000
./node_modules/.bin/vp check --fix   # コミット前チェック (npx vp は使えない)
npm run generate                     # 書き出し
corepack yarn add <pkg>              # 依存の追加 (yarn 単体は使わない)
```

テストはない。変更したらコンパイルが通るかを確かめ、ブラウザでの確認はユーザーに頼むか、確かめていないことをはっきり伝える。

## 課題の進め方 (Spec Kit 風)

大きめの作業は `Doc/specs/NNN-名前/` に spec → plan → tasks の順に書いてから実装する。
コマンドは `.claude/commands/` の `/spec` `/plan` `/tasks` `/implement`。
1 ファイルで終わる小さな修正は spec なしで直してよい。

## revuekitz

UI は自作ライブラリ revuekitz を優先して使う。使う前に `content/documents/revuekitz/` の該当ドキュメントで props / イベントを確かめる。
使いにくい・足りない・ドキュメントと違う、に気づいたら、サイト側で回避したうえで `Doc/revuekitz-improvements.md` に 1 行足し、返事の中で revuekitz の直し方を提案する。

## してはいけないこと

- 頼まれていないコミット・push はしない。コミットするときは、その作業に関係するファイルだけを入れる (前から残っている変更は入れずに伝える)
- `Doc/constitution.md` に合わないやり方を黙って選ばない。合わないときは理由を plan.md かユーザーへの返事に書く
- spec の「状態」と `Doc/backlog.md` の表をずらさない。どちらかを変えたら、もう片方も変える
