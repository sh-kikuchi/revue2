# 004. Designs ページに CSS アニメーションのデモを作る

- 状態: 完了
- 登録日: 2026-12-17
- 完了日: 2026-12-20
- コミット: `0825e5a`

> 完了の条件のうち「よく使う部品」のデモと `prefers-reduced-motion` のコード例は入れないまま、完了とした (2026-12-20)。

## 背景

CSS アニメーションの基礎を、日常的に使える形で覚えたい。Designs ページ (`pages/designs.vue`) には Images / Colors / Borders / Layouts のタブがあり、どれも「左にプレビュー + CSS コード、右に設定」の形になっている。同じ形で Animations タブを足す。

## やること

`components/local/designs/` に新しいコンポーネントを作り、`pages/designs.vue` のタブに `Animations` を追加する。作りは `BorderStyle.vue` に合わせる (`GridRow` / `GridColumn`、`<CodeSnippet lang="css">`、`.design-controls` + `SelectField`)。

デモの候補 (よく使う順):

| デモ | 覚えること | 設定で変えられるもの |
| --- | --- | --- |
| transition (ホバー) | `transition-property` / `duration` / `delay` | 変える値 (色・大きさ・影)、時間 |
| easing の比較 | `ease` / `linear` / `ease-in-out` / `cubic-bezier()` / `steps()` | easing の種類 |
| keyframes | `@keyframes`、`animation-iteration-count` / `direction` / `fill-mode` | 動き (フェード・スライド・回転・ゆれ・点滅)、回数、向き |
| よく使う部品 | ローディングスピナー、スケルトン表示、ボタンの押し込み | 種類 |

## 完了の条件

- [ ] Designs に Animations タブがあり、上のデモが動く
- [ ] 設定を変えるとプレビューとコードの両方が変わり、コピーしたコードがそのまま使える
- [ ] 動かすのは `transform` と `opacity` を中心にする (重くならないため)
- [ ] `prefers-reduced-motion` の書き方もコード例に入れる
- [ ] スマホ幅でも崩れない
