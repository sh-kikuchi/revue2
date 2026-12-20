# constitution — このプロジェクトの原則と規約

計画を立てるとき・コードを書くときに守ること。人が作業するときも、Claude が作業するときも同じものを見る (CLAUDE.md からこのファイルを読み込んでいる)。

- ここには「どの作業にも当てはまること」だけを書く。部品ごとの細かい注意は、それぞれの文書 (revuekitz なら [revuekitz-improvements.md](revuekitz-improvements.md)) に書く
- ここに合わない作り方をするときは、plan.md にその理由を書く。ルールを変えたくなったら、このファイルを直す

---

## 1. 原則

1. **作りながら学ぶサイト。** Re:Vue は個人サイト兼、Web の技術を試して覚える場所。動けばよいのではなく、あとで読み返して仕組みがわかるコードにする
2. **自分の道具を使い、育てる。** UI は自作のライブラリ revuekitz を優先して使う。使いにくいところは、その場で直し方を提案し、revuekitz 側を良くする (→ [4. revuekitz](#4-revuekitz))
3. **今あるものに合わせる。** 新しく作る前に、同じページ・同じフォルダの既存のコードを見て書き方を合わせる。合わせられないときは理由を残す
4. **コメントは日本語で「なぜ」を書く。** 何をしているかはコードを読めばわかる。わかりにくい理由、ハマった点、数字の根拠を残す
5. **小さく作って、確かめる。** テストは置いていない。変えたらブラウザで見て、完了の条件を 1 つずつ確かめる
6. **静的サイトとして壊さない。** `nuxt generate` で書き出して配信している。JS が動く前の HTML でも中身が見えるようにする
7. **重くしない。** ページ専用の大きなライブラリは、そのページだけで読み込む。アニメーションは `transform` と `opacity` を中心にする
8. **誰でも使えるようにする。** キーボードやタップでも操作でき、スマホ幅でも崩れない。動きを減らす設定 (`prefers-reduced-motion`) を尊重する

---

## 2. 技術の前提

| 項目 | 使っているもの |
| --- | --- |
| フレームワーク | Nuxt 4 (Vue 3、`<script setup>`)。SSG (`nuxt generate`) |
| UI 部品 | revuekitz (自作のライブラリ) |
| 状態管理 | pinia + pinia-plugin-persistedstate (保存先は localStorage) |
| Markdown | Ox Content (`modules/ox-content.ts`) |
| ツール | Vite+ (`vp check` で format / lint / 型チェック) |
| パッケージ | yarn 4。**必ず `corepack yarn`** |
| Node | `.node-version` のとおり |
| 配信 | Netlify (Linux。ファイル名の大文字・小文字を区別する) |

---

## 3. コンポーネントの構成

### 全体の図

```mermaid
flowchart TD
    app["app.vue"] --> layout["layouts/<br/>ヘッダー・ナビ・フッター"]
    layout --> page["pages/*.vue<br/>1 ファイル = 1 URL"]

    page --> local["components/local/ページ名/<br/>そのページ専用の部品"]
    page --> global["components/global/<br/>どのページでも使う部品"]
    page --> docs["pages/[...slug].vue<br/>→ server/api/content<br/>→ content/documents/*.md"]

    local --> logic["composables/ ・ store/ ・ utils/<br/>画面を持たない処理"]

    local --> rk
    global --> rk
    page --> rk
    layout --> rk
    rk[["revuekitz<br/>ボタン・入力欄・レイアウト・表 など"]]
```

- 上から下へだけ使う。下の層 (revuekitz、composables など) が上の層 (pages、components/local) を import しない
- 画面のない処理 (計算、保存、API) は composables / store / utils に出し、部品は表示に集中させる

### ページの中の分け方

タブなどで中が分かれるページは、区切りごとにフォルダを分ける。区切りをまたいで使う部品は、ページのフォルダ直下に置く。

```mermaid
flowchart LR
    page["pages/designs.vue<br/>(TabPanel)"] --> t1["designs/images/"]
    page --> t2["designs/colors/"]
    page --> t3["designs/borders/"]
    page --> t4["designs/layouts/"]
    page --> t5["designs/animations/<br/>└ easing/"]
    t1 & t2 & t3 & t4 & t5 --> shared["designs/CodeSwitch.vue<br/>(ページ内で共通)"]
```

```
components/local/<ページ名>/
  <区切り>/             タブなどの区切りごとのフォルダ (さらに細かく分けてもよい)
  SharedPart.vue        ページ内の区切りをまたいで使う部品
```

### 置き場所の決め方

| 使う範囲 | 置き場所 |
| --- | --- |
| 1 つのページの、1 つの区切りの中だけ | `components/local/<ページ>/<区切り>/` |
| 1 つのページの中で、区切りをまたいで | `components/local/<ページ>/` |
| 2 つ以上のページで | まず revuekitz に入れられないか考える。サイト固有なら `components/global/` |

### import

- コンポーネントは **自動 import に頼らず、使う側で明示的に import する**。パスの先頭は `@/` にそろえる
- ファイルを移動したら、`@/components/...` を検索して import をすべて直す。移動は `git mv` で行う
- ファイル名と import の大文字・小文字を完全に一致させる (Windows では違っても動くが、Netlify で失敗する → [troubleshooting.md](troubleshooting.md))

---

## 4. revuekitz

revuekitz は自作の Vue 部品ライブラリ。このサイトは revuekitz の **使い手であり、試験場** でもある。

### まず revuekitz を使う

UI を作るときは、素の HTML (`<input>`、`<button>`、`<table>` など) を書く前に、revuekitz に使える部品がないか確かめる。

- ドキュメント: `content/documents/revuekitz/` (サイトでは `/documents/revuekitz/`)。ファイル名の番号の範囲がカテゴリになっている

  | 番号 | カテゴリ | 例 |
  | --- | --- | --- |
  | 1xx | ボタン | BasicButton、PushButton |
  | 2xx | 表示 | CardFlame、ModalDialog、TabPanel、ToolTip、CodeSnippet |
  | 3xx | 入力欄 | TextField、NumberField、SelectField、RadioField、RangeField、ColorField |
  | 4xx | アイコン | ImgIcon、SvgIcon |
  | 5xx | レイアウト | GridRow、GridColumn、LayoutWrapper、NavBar |
  | 6xx | リスト | AccordionMenu、TreeList、PaginateList、ToDoList |
  | 7xx | 表 | DataTable、EditableTable |
  | 8xx | カレンダー | EventCalendar |

- props / イベントは推測せず、各ドキュメントの「データ」の節を見る
- import は `import { GridRow } from "revuekitz";`。スタイルは `import "revuekitz/dist/style.css";`

### 使いにくければ、その場で提案する

revuekitz で足りない・使いにくい・ドキュメントと違う、に気づいたら:

1. サイト側で回避して作業は進める。回避した場所に `revuekitz で直す候補` とコメントを書く
2. [revuekitz-improvements.md](revuekitz-improvements.md) に 1 行足す (困ったこと、回避、直し方の案)
3. ユーザーへの返事で「revuekitz をこう直せば、この回避は要らなくなる」と提案する

似た部品をサイト側で 2 回以上作りそうになったら、それも revuekitz に入れる候補として提案する。

---

## 5. Vue / CSS の書き方

- `<script setup>` で書く。値は `ref` / `computed`、まとまった状態は `reactive`
- 新しく作る部品のクラス名は `revuekitz-{部品名}-{部分}` のケバブケース (例: `revuekitz-hover-transition-box`)。revuekitz 本体の命名に合わせるため。BEM の `__` / `--` は使わない。既存の古いクラスは、頼まれない限りそのままでよい
- スタイルは `<style scoped>`。ページ全体に効かせるものだけ scoped なしにし、なぜ全体に効かせるかをコメントに書く
- 値を CSS に渡すときは、要素ごとの値はテンプレートの `:style`、部品全体の値は CSS の `v-bind()`。`:hover` などで使う値は CSS 変数にして渡す
- scoped の中の `@keyframes` は Vue が名前を書き換える。アニメーション名はクラスで付け、`:style` では渡さない
- 学習用のデモは「見出し + 一言の説明 + プレビュー + コード」と「設定」を並べる。コードはコピーしてそのまま動くものにし、違いがわかる比較用の見本を置く

---

## 6. 確かめ方

| やること | コマンド |
| --- | --- |
| 開発サーバー | `npm run dev` (http://localhost:3000) |
| コミット前チェック | `./node_modules/.bin/vp check --fix` (`npx vp` は使えない) |
| 書き出し | `npm run generate` |
| 依存の追加 | `corepack yarn add <pkg>` |

テストはない。変更はブラウザで、PC 幅とスマホ幅の両方で確かめる。

---

## 7. git

- 作業は `dev` ブランチ。`main` へは PR で入れる
- コミットメッセージは英語の Conventional Commits: `feat:` / `fix:` / `docs:` / `chore:` + 要約 + ` (YYYY-MM-DD)`
  - 例: `feat: add an Animations tab to Designs and split design components by tab (2026-12-20)`
- 1 つのコミットには 1 つの話だけを入れる。作業と関係ない変更 (前から残っている変更など) は入れない

---

## 8. 文書

- 課題は `Doc/specs/` に spec → plan → tasks の順で書く ([Doc/README.md](README.md#課題の進め方))
- 終わったら spec.md と `Doc/backlog.md` の状態を更新し、完了日とコミットを書く
- あとでもう一度やる手順は `Doc/guides/`、学んだことは `Doc/learning/`、ハマって解決したことは `Doc/troubleshooting.md`、revuekitz の改善候補は `Doc/revuekitz-improvements.md` に書く
