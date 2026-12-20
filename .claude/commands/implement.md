---
description: tasks.md を上から順に実装し、終わった作業にチェックを付ける (Spec Kit の implement にあたる)
argument-hint: <課題の番号 (例: 006)>
---

課題 $ARGUMENTS を、tasks.md のとおりに実装する。

## 手順

1. `Doc/specs/$ARGUMENTS-*/` の `spec.md`・`plan.md`・`tasks.md` と `Doc/constitution.md` を読む。tasks.md がなければ、先に `/tasks` を使うよう伝えて止まる
2. チェックの付いていない一番上の作業から、順番にやる
   - 1 つ終わるごとに確かめ (コンパイル / `./node_modules/.bin/vp check --fix`)、tasks.md のチェックを付ける
   - plan と違うやり方が必要になったら、勝手に変えずに止まって相談する。決まったら plan.md も直す
   - ブラウザでしか確かめられないことは、確かめていないと記録して先へ進む
3. 「仕上げ」の節まで来たら:
   - `vp check` を通す
   - spec の完了の条件のうち、確かめたものにチェックを付ける。ブラウザでの確認が要るものは、ユーザーに確かめ方を伝える
   - 状態を「完了」にするのは、ユーザーが確かめてから (spec.md と `Doc/backlog.md` を同時に変える)
4. **コミットはしない。** やったこと、確かめたこと、確かめていないことを返し、コミットするか聞く
