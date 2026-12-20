# 003. Vue Transition をアプリ内の使えるところに入れる

- 状態: 未着手
- 登録日: 2026-12-17
- 完了日: 
- コミット: 

## 背景

Vue の `<Transition>` / `<TransitionGroup>` を覚えたい。デモ用のコーナーは作らず、今あるページで「出たり消えたり」「並びが変わったり」する箇所に入れて、使いながら覚える。

基本の仕組み:

- `<Transition name="fade">` で包んだ要素が `v-if` / `v-show` で出入りするとき、`fade-enter-from` → `fade-enter-active` → `fade-enter-to` のようにクラスが順に付く。CSS の `transition` で動かす
- 切り替え (A が消えて B が出る) は `mode="out-in"` で順番にする
- リストは `<TransitionGroup>`。`key` は配列の番号 (`:key="i"`) ではなく、項目ごとに変わらない値が必要。追加・削除で動く項目は `*-move` クラスで滑らかに並び直せる
- ページ切り替えは Nuxt の `app.pageTransition` (nuxt.config.ts) で全ページにかけられる

## 入れる候補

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

## 完了の条件

- [ ] 上の候補のうち、少なくとも モーダル・開閉・リスト・切り替え・ページ遷移 の 5 種類を 1 か所ずつ入れる
- [ ] `prefers-reduced-motion` が有効なときは動かさない (global.css で transition を切る)
- [ ] labels の id 追加で、すでに localStorage に保存されたデータが壊れない (id が無い古いデータにも id を振る)
- [ ] ページ遷移を入れても、`layouts/default.vue` のスクロールを上に戻す処理が今どおり動く
- [ ] 使い方を短くメモしておく (クラス名の順番、`mode`、`TransitionGroup` の `key`)
