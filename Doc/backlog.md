# 課題リスト

まだ手を付けていない改善のメモ。着手したら「状態」を更新し、終わったら手順書 (`Doc/*.md`) やコミットへのリンクを書く。

| No. | 件名                                               | 状態   | 登録日     |
| --- | -------------------------------------------------- | ------ | ---------- |
| 1   | スクロール表示 (reveal) を他のページでも使えるようにする | 未着手 | 2026-12-09 |
| 2   | RevueComponents.vue のグローバルな `section` スタイルを閉じ込める | 未着手 | 2026-12-09 |
| 3   | Vue Transition をアプリ内の使えるところに入れる | 未着手 | 2026-12-17 |
| 4   | Designs ページに CSS アニメーションのデモを作る | 完了 | 2026-12-17 |
| 5   | 3D を学ぶページを新しく作る (three.js) | 未着手 | 2026-12-17 |

---

## 1. スクロール表示 (reveal) を他のページでも使えるようにする

### 背景

About ページ (`pages/about.vue`) に、スクロールすると要素が下からふわっと表示される演出を入れた。今は About の中に直接書いてあり、他のページでは使えない。

今の仕組み:

- 動かしたい要素に `data-reveal` を付ける
- `onMounted` でルート要素に `is-reveal-ready` を付け、`data-reveal` の要素を `IntersectionObserver` に登録する
- 画面に入ったら `is-revealed` を付け、CSS の `transition` で `opacity: 0 / translateY(20px)` から元に戻す
- 一度表示したら `unobserve`。ページを離れるときに `disconnect`
- `prefers-reduced-motion` のときや `IntersectionObserver` が無いときは何もしない (最初から見えたまま)
- JS が動く前は隠さないので、SSG の HTML には最初から中身が見えている

### やること

About の処理と CSS を共通化して、どのページでも `data-reveal` を付けるだけで使えるようにする。

やり方の候補:

| 案 | 中身 | 良いところ | 気になるところ |
| --- | --- | --- | --- |
| A. composable (おすすめ) | `composables/useReveal.ts` に `useReveal(rootRef)` を作る。CSS は `assets/css/global.css` へ | 今の書き方 (`data-reveal` + ルート要素) をそのまま使える。Nuxt が自動で import する | ページごとに `const root = ref(); useReveal(root)` の 2 行が要る |
| B. カスタムディレクティブ | `plugins/reveal.client.ts` で `v-reveal` を登録する | 要素に `v-reveal` と書くだけ。ルート要素の ref が要らない | 要素ごとに observer を作るか、共有の observer を管理する必要がある。SSG で書き出すときにディレクティブの扱いに注意 |

### 完了の条件

- [ ] About ページの見た目と動きが今と変わらない
- [ ] About 以外のページ 1 つ以上で使ってみて動く (候補: `pages/index.vue`、`pages/projects/index.vue`)
- [ ] `prefers-reduced-motion` が有効なとき、アニメーションせずに最初から表示される
- [ ] JS を切った状態 (または生成された HTML) で、中身がすべて見えている
- [ ] ページを移動しても observer が残らない (`onBeforeUnmount` / ディレクティブの `unmounted` で止める)
- [ ] 使い方を短く書いておく (`data-reveal` を付ける、ルートの準備のしかた)

### メモ

- 表示までの遅れを少しずつずらす (順番に出す) なら、`data-reveal="2"` のように値を持たせて `transition-delay` に使う手もある。必要になってからでよい
- `rootMargin: "0px 0px -10% 0px"` は About で決めた値。ページによって変えたいなら引数にする

---

## 2. RevueComponents.vue のグローバルな `section` スタイルを閉じ込める

### 背景

`components/global/RevueComponents.vue` の末尾にある次のスタイルが `scoped` になっておらず、サイト中の `<section>` すべてに効いている。

```css
section {
  margin: 20px;
  overflow-x: auto;
}
```

これまでに出た影響:

- About ページで、各セクションの間に 20px のすき間ができていた → `pages/about.vue` の中で `.about-lp section { margin: 0; }` と打ち消して対処
- スロットマシン (`components/local/games/slot/SlotMachine.vue`) でも打ち消している

### やること

このスタイルを RevueComponents のデモの中だけに効くようにする (`<style scoped>` にする、など)。直したあとは、About とスロットマシンの打ち消しを消せる。

### 気をつけること

`<section>` を使っている他のファイルは、今この margin が効いた状態で見た目ができている。直すと余白が変わるので、1 つずつ見て確認する。

- `pages/index.vue`、`pages/labels.vue`、`pages/walks.vue`
- `components/local/designs/images/ImageEdit.vue`
- `components/local/games/slot/SlotComponent.vue`
- `components/local/projects/` (DigLiveTemplate / GhostPhpTemplate / ProjectCard / RevueKitzTemplate)
- `components/local/sounds/` (CamelotConverter / MusicalScale / Sequencer)

### 完了の条件

- [ ] RevueComponents のデモ (`/documents/revuekitz/*`) の余白が今と同じ
- [ ] 上のファイルを使うページで、余白が崩れていない (崩れたら、そのファイル側で必要な余白を付ける)
- [ ] `pages/about.vue` と `SlotMachine.vue` の打ち消しを消しても見た目が変わらない

---

## 3. Vue Transition をアプリ内の使えるところに入れる

### 背景

Vue の `<Transition>` / `<TransitionGroup>` を覚えたい。デモ用のコーナーは作らず、今あるページで「出たり消えたり」「並びが変わったり」する箇所に入れて、使いながら覚える。

基本の仕組み:

- `<Transition name="fade">` で包んだ要素が `v-if` / `v-show` で出入りするとき、`fade-enter-from` → `fade-enter-active` → `fade-enter-to` のようにクラスが順に付く。CSS の `transition` で動かす
- 切り替え (A が消えて B が出る) は `mode="out-in"` で順番にする
- リストは `<TransitionGroup>`。`key` は配列の番号 (`:key="i"`) ではなく、項目ごとに変わらない値が必要。追加・削除で動く項目は `*-move` クラスで滑らかに並び直せる
- ページ切り替えは Nuxt の `app.pageTransition` (nuxt.config.ts) で全ページにかけられる

### 入れる候補

| 場所 | 今の書き方 | 使うもの |
| --- | --- | --- |
| `components/local/landscapes/GalleryModal.vue` | `v-show="props.isVisible"` (背景と中身) | `<Transition>` でフェード + 中身を少し拡大 |
| `components/local/layouts/Popup.vue` | `v-if="visible"` | `<Transition>` でフェード |
| `pages/labels.vue` | カテゴリの開閉 `v-if="category.toggle"` | `<Transition>` で開閉 |
| `pages/labels.vue` | カテゴリ・項目の `v-for` (`:key="i"` / `:key="j"`) | `<TransitionGroup>`。先に store (`store/labels.ts`) に変わらない id を持たせる |
| `components/local/generators/String.vue` | 結果 `v-if="randomStringArea"` | `<Transition>` でフェード |
| `components/local/sounds/CamelotConverter.vue` | 結果 `v-if="result"`、候補リスト | `<Transition>` / `<TransitionGroup>` |
| `components/local/times/Pomodoro.vue` | フェーズ表示、開始/停止ボタンの `v-if` | `mode="out-in"` で切り替え |
| `pages/walks.vue` | 「ルートを検索中…」`v-if="loading"`、徒歩モードだけの欄 | `<Transition>` でフェード |
| 全ページ | ページ遷移 | `app.pageTransition` |

### 完了の条件

- [ ] 上の候補のうち、少なくとも モーダル・開閉・リスト・切り替え・ページ遷移 の 5 種類を 1 か所ずつ入れる
- [ ] `prefers-reduced-motion` が有効なときは動かさない (global.css で transition を切る)
- [ ] labels の id 追加で、すでに localStorage に保存されたデータが壊れない (id が無い古いデータにも id を振る)
- [ ] ページ遷移を入れても、`layouts/default.vue` のスクロールを上に戻す処理が今どおり動く
- [ ] 使い方を短くメモしておく (クラス名の順番、`mode`、`TransitionGroup` の `key`)

---

## 4. Designs ページに CSS アニメーションのデモを作る

完了 (2026-12-20): コミット `0825e5a`

### 背景

CSS アニメーションの基礎を、日常的に使える形で覚えたい。Designs ページ (`pages/designs.vue`) には Images / Colors / Borders / Layouts のタブがあり、どれも「左にプレビュー + CSS コード、右に設定」の形になっている。同じ形で Animations タブを足す。

### やること

`components/local/designs/` に新しいコンポーネントを作り、`pages/designs.vue` のタブに `Animations` を追加する。作りは `BorderStyle.vue` に合わせる (`GridRow` / `GridColumn`、`<CodeSnippet lang="css">`、`.design-controls` + `SelectField`)。

デモの候補 (よく使う順):

| デモ | 覚えること | 設定で変えられるもの |
| --- | --- | --- |
| transition (ホバー) | `transition-property` / `duration` / `delay` | 変える値 (色・大きさ・影)、時間 |
| easing の比較 | `ease` / `linear` / `ease-in-out` / `cubic-bezier()` / `steps()` | easing の種類 |
| keyframes | `@keyframes`、`animation-iteration-count` / `direction` / `fill-mode` | 動き (フェード・スライド・回転・ゆれ・点滅)、回数、向き |
| よく使う部品 | ローディングスピナー、スケルトン表示、ボタンの押し込み | 種類 |

### 完了の条件

- [ ] Designs に Animations タブがあり、上のデモが動く
- [ ] 設定を変えるとプレビューとコードの両方が変わり、コピーしたコードがそのまま使える
- [ ] 動かすのは `transform` と `opacity` を中心にする (重くならないため)
- [ ] `prefers-reduced-motion` の書き方もコード例に入れる
- [ ] スマホ幅でも崩れない

---

## 5. 3D を学ぶページを新しく作る (three.js)

### 背景

3D (three.js) を学びたい。今ある `pages/animation.vue` は three.js の球 + GSAP のカメラ移動を試したもので、次の問題がある。

- カメラが動かない (GSAP の行き先が `5*sin(2π) ≈ 0`, `5*cos(2π) = 5` で、最初の位置と同じ)
- ページを離れても `requestAnimationFrame` のループ・renderer・GSAP の tween が止まらない
- 画面サイズが変わっても追従しない。canvas が window の高さで、`<main>` からはみ出す
- テクスチャを threejs.org から直接読み込んでいる
- ナビからリンクされていない

### やること

学習用の 3D ページを新しく作る (名前は着手時に決める。`pages/animation.vue` は作り直すか消す)。基礎から 1 つずつ段階を切り替えて見られるようにする。

段階の候補:

1. Scene / Camera / Renderer と立方体を回す (描画ループ)
2. ライトとマテリアル (`MeshBasicMaterial` と `MeshStandardMaterial` の違い)
3. OrbitControls でマウス・指で回す
4. テクスチャ (画像はリポジトリに置く)
5. 時間を使ったアニメーション (`Clock`、GSAP の tween)
6. クリックで物体を選ぶ (Raycaster)

### 完了の条件

- [ ] 段階を切り替えて見られ、それぞれにコードの要点が書いてある
- [ ] ページを離れたらループ・renderer・イベントがすべて止まる / 破棄される
- [ ] canvas が `<main>` の中に収まり、画面サイズの変更に追従する
- [ ] 外部サイトから画像を直接読み込まない
- [ ] three.js はこのページだけで読み込まれる (他のページが重くならない)
- [ ] ナビにリンクを追加する
