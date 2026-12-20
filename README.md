# Re:Vue

Web の技術を作りながら覚えるための個人サイト。Nuxt 4 の静的サイトで、Netlify から配信している。

- 学習用のツール (Designs、Converts、Sounds、Times、Walks など)
- 自作の UI ライブラリ [revuekitz](https://www.npmjs.com/package/revuekitz) と ghostphp のドキュメント (`content/documents/`)
- ホーム画面に入れられる PWA

## はじめに

Node 24 (`.node-version`) と corepack を使う。PC に入っている yarn 1 ではなく、必ず `corepack yarn` を使う。

```bash
corepack yarn install
npm run dev        # http://localhost:3000
```

| やること | コマンド |
| --- | --- |
| 開発サーバー | `npm run dev` |
| コミット前チェック (format / lint / 型) | `./node_modules/.bin/vp check --fix` |
| 書き出し (Netlify と同じ) | `npm run generate` |
| 書き出したものを手元で見る | `npm run preview` |

## 構成

```mermaid
flowchart TD
    layout["layouts/<br/>ヘッダー・ナビ・フッター"] --> page["pages/*.vue<br/>1 ファイル = 1 URL"]
    page --> local["components/local/ページ名/<br/>そのページ専用の部品"]
    page --> global["components/global/<br/>どのページでも使う部品"]
    local --> logic["composables/ ・ store/ ・ utils/<br/>画面を持たない処理"]
    page & local & global --> rk[["revuekitz<br/>自作の UI 部品ライブラリ"]]
    page --> docs["content/documents/<br/>ドキュメント (Markdown)"]
```

- UI はまず [revuekitz](https://www.npmjs.com/package/revuekitz) の部品で作る (使い方は `content/documents/revuekitz/`)
- タブなどで中が分かれるページは、`components/local/<ページ>/<タブ>/` のように区切りごとにフォルダを分ける
- 決まりごとの詳細と、置き場所の決め方は [Doc/constitution.md の「コンポーネントの構成」](Doc/constitution.md#3-コンポーネントの構成)

## 文書

| 読む人 | ファイル |
| --- | --- |
| 全員 | [Doc/README.md](Doc/README.md) — 文書の目次と、課題の進め方 |
| 作業する人 | [Doc/constitution.md](Doc/constitution.md) — 原則と規約 |
| Claude Code | [CLAUDE.md](CLAUDE.md) — Claude が毎回読む入口 |

## `content/` の Markdown の表示のしかた

`content/` は [Ox Content](https://github.com/ubugeeei-prod/ox-content) (`@ox-content/napi`) で HTML にしている。処理はローカルモジュール `modules/ox-content.ts` (Nuxt が自動で登録する)。

- `content/` は `documents/` (revuekitz / ghostphp のドキュメント) だけ。昔のブログ記事と下書きは消した (git の履歴には残っている)
- ビルド時にすべての `.md` を HTML にし、サーバーのバンドルに `#ox-content` として埋め込む。ディスクにはキャッシュしないので、`.data` フォルダはもうない
- `pages/[...slug].vue` が `server/api/content/page` から `path` で 1 件読む
- 記事の URL は frontmatter の `path` (なければファイルのパス)。`path` はファイル名と合わせる。同じ `path` が 2 つあると片方が開けなくなる
- `npm run dev` 中に `content/` のファイルを直すと、数秒でサーバーのバンドルが作り直される
- コードブロックの色は Dracula の配色で、`assets/css/ox-content-dracula.css` に CSS 変数で書いてある

詳しい経緯は [Doc/guides/ox-content-migration.md](Doc/guides/ox-content-migration.md)、困ったときは [Doc/troubleshooting.md](Doc/troubleshooting.md)。
