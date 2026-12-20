---
description: spec.md をもとに、作り方を plan.md に書く (Spec Kit の plan にあたる)
argument-hint: <課題の番号 (例: 006)>
---

課題 $ARGUMENTS の plan (どう作るか) を書く。

## 手順

1. `Doc/specs/$ARGUMENTS-*/spec.md` と `Doc/constitution.md` を読む。spec.md がなければ、先に `/spec` を使うよう伝えて止まる
2. spec の「メモ」にユーザーが決めることが残っていて、それで作り方が変わるなら、先に質問する
3. 変える場所のコードと、同じページ・フォルダの似たコンポーネントを読む。既存の書き方に合わせる
4. `Doc/specs/_templates/plan.md` をもとに、同じフォルダに `plan.md` を書く
   - 案が複数あるときは表で比べ、選んだ案と理由を書く
   - 「変えるファイル」はパスを全部書く (新規 / 変更 / 削除)
   - spec の完了の条件それぞれについて、確かめ方を書く
   - constitution に合わない作り方をするなら、その理由を書く
5. spec.md の状態が `未着手` なら `着手中` にし、`Doc/backlog.md` の表も同じにする
6. plan の要点 (選んだ案、変えるファイル、気をつけること) を返す。tasks には進まない
