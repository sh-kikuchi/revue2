---
description: plan.md を、順番にこなせる作業のチェックリスト tasks.md に分ける (Spec Kit の tasks にあたる)
argument-hint: <課題の番号 (例: 006)>
---

課題 $ARGUMENTS の tasks (作業の順番) を書く。

## 手順

1. `Doc/specs/$ARGUMENTS-*/` の `spec.md` と `plan.md` を読む。plan.md がなければ、先に `/plan` を使うよう伝えて止まる
2. `Doc/specs/_templates/tasks.md` をもとに、同じフォルダに `tasks.md` を書く
   - 1 つの作業は、終わったら確かめられる大きさにする (ブラウザで見る / `vp check` が通る)
   - 先にやらないと次ができないものを上に置く (例: store に id を足す → それを使う画面)
   - 各作業に、触るファイルを書く
   - plan の「変えるファイル」がすべてどこかの作業に入っているか確かめる
   - 「仕上げ」の節はテンプレートのまま残す
3. 作業の数と、順番の考え方を短く返す。実装には進まない
