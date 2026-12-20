# 課題リスト

まだ手を付けていない改善のメモ。着手したら「状態」を更新し、終わったら手順書 (`Doc/*.md`) やコミットへのリンクを書く。

| No. | 件名                                               | 状態   | 登録日     |
| --- | -------------------------------------------------- | ------ | ---------- |
| 1   | スクロール表示 (reveal) を他のページでも使えるようにする | 未着手 | 2026-12-09 |
| 2   | RevueComponents.vue のグローバルな `section` スタイルを閉じ込める | 未着手 | 2026-12-09 |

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
