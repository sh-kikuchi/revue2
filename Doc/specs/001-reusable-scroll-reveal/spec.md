# 001. スクロール表示 (reveal) を他のページでも使えるようにする

- 状態: 未着手
- 登録日: 2026-12-09
- 完了日: 
- コミット: 

## 背景

About ページ (`pages/about.vue`) に、スクロールすると要素が下からふわっと表示される演出を入れた。今は About の中に直接書いてあり、他のページでは使えない。

今の仕組み:

- 動かしたい要素に `data-reveal` を付ける
- `onMounted` でルート要素に `is-reveal-ready` を付け、`data-reveal` の要素を `IntersectionObserver` に登録する
- 画面に入ったら `is-revealed` を付け、CSS の `transition` で `opacity: 0 / translateY(20px)` から元に戻す
- 一度表示したら `unobserve`。ページを離れるときに `disconnect`
- `prefers-reduced-motion` のときや `IntersectionObserver` が無いときは何もしない (最初から見えたまま)
- JS が動く前は隠さないので、SSG の HTML には最初から中身が見えている

## やること

About の処理と CSS を共通化して、どのページでも `data-reveal` を付けるだけで使えるようにする。

やり方の候補:

| 案 | 中身 | 良いところ | 気になるところ |
| --- | --- | --- | --- |
| A. composable (おすすめ) | `composables/useReveal.ts` に `useReveal(rootRef)` を作る。CSS は `assets/css/global.css` へ | 今の書き方 (`data-reveal` + ルート要素) をそのまま使える。Nuxt が自動で import する | ページごとに `const root = ref(); useReveal(root)` の 2 行が要る |
| B. カスタムディレクティブ | `plugins/reveal.client.ts` で `v-reveal` を登録する | 要素に `v-reveal` と書くだけ。ルート要素の ref が要らない | 要素ごとに observer を作るか、共有の observer を管理する必要がある。SSG で書き出すときにディレクティブの扱いに注意 |

## 完了の条件

- [ ] About ページの見た目と動きが今と変わらない
- [ ] About 以外のページ 1 つ以上で使ってみて動く (候補: `pages/index.vue`、`pages/projects/index.vue`)
- [ ] `prefers-reduced-motion` が有効なとき、アニメーションせずに最初から表示される
- [ ] JS を切った状態 (または生成された HTML) で、中身がすべて見えている
- [ ] ページを移動しても observer が残らない (`onBeforeUnmount` / ディレクティブの `unmounted` で止める)
- [ ] 使い方を短く書いておく (`data-reveal` を付ける、ルートの準備のしかた)

## メモ

- 表示までの遅れを少しずつずらす (順番に出す) なら、`data-reveal="2"` のように値を持たせて `transition-delay` に使う手もある。必要になってからでよい
- `rootMargin: "0px 0px -10% 0px"` は About で決めた値。ページによって変えたいなら引数にする
