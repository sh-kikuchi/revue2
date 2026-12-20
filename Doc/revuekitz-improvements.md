# revuekitz の改善候補

このサイトで revuekitz を使っていて見つけた「使いにくい」「足りない」「ドキュメントと違う」の記録。
revuekitz は自作のライブラリなので、ここに溜まったものを revuekitz 側で直す。

- 見つけたら、その場で 1 行足す (直すのはあとでよい)。サイト側で回避したときは、その場所のコードにも `revuekitz で直す候補` とコメントを書く
- revuekitz で直してサイトの回避を消したら、状態を `済` にし、直した版を書く

| No. | 部品 | 困ったこと | サイトでの回避 | 直し方の案 | 状態 |
| --- | --- | --- | --- | --- | --- |
| 1 | RangeField | ドキュメントでは `modelValue (number)` だが、`update:modelValue` は文字列を返す | `@update:modelValue="(v) => (x = Number(v))"` と毎回書く (Designs の Animations タブ) | 数値にして返す。またはドキュメントを「文字列」に直す | 未 |
| 2 | RadioField | `name` を渡さないとラジオボタンが 1 つのグループにならない (矢印キーで選べない) | 毎回 `name` を付ける | `name` がないときは、内部で作っている id から自動で付ける | 未 |
| 3 | RadioField | 選択肢の並び (幅・余白) をサイト側で上書きしている | `components/local/designs/layouts/FlexBox.vue` の `.revuekitz-radio-field > div` | 並び方を props (縦 / 横、幅) で選べるようにする | 未 |
| 4 | (label) | `label` の上の余白をサイト側で打ち消している | `FlexBox.vue` の `label { margin-top: 0; }` (グローバル) | どの部品の `label` に余白が付いているか調べて、revuekitz 側で外す | 未 |
| 5 | ドキュメント | 「レベル」「カテゴリー」の書き方がそろっていない (`Atoms（原子）` / `原子（Atom）`、`Icons` / `icons`、`レイアウト (Layout)`) | — | `Atoms (原子)` のように 1 つの書き方にそろえる | 未 |
