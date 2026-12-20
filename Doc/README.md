# Doc — このプロジェクトの文書

## 目次

| ファイル | 中身 | いつ読むか |
| --- | --- | --- |
| [constitution.md](constitution.md) | 原則と規約 (フォルダ、命名、書き方、git) | 作業を始める前。迷ったとき |
| [backlog.md](backlog.md) | 課題の一覧と状態 | 次に何をやるか決めるとき |
| [specs/](specs/) | 課題 1 件ずつの spec / plan / tasks | 課題に取りかかるとき |
| [guides/](guides/) | もう一度やるときの手順書 | 同じ作業をもう一度するとき |
| [learning/](learning/) | 学んだことのメモ | 仕組みを思い出したいとき |
| [troubleshooting.md](troubleshooting.md) | ハマって解決したこと | エラーで困ったとき |
| [revuekitz-improvements.md](revuekitz-improvements.md) | revuekitz の改善候補 | revuekitz で困ったとき。revuekitz を直すとき |

### guides/

- [ox-content-migration.md](guides/ox-content-migration.md) — Nuxt Content を Ox Content に置き換えた手順
- [pwa-setup.md](guides/pwa-setup.md) — PWA にした手順
- [vite-plus-migration.md](guides/vite-plus-migration.md) — Vite+ を入れた手順 (日常のコマンドもここ)

### learning/

- [server-api-learning.md](learning/server-api-learning.md) — `server/api/` を自分で書くためのメモ

---

## 課題の進め方

[GitHub Spec Kit](https://github.com/github/spec-kit) と同じ考え方で、**「何を・なぜ」→「どう作るか」→「作業の順番」→「実装」** の順に、1 段ずつ文書にしてから進める。
文書が先にあるので、途中で止めても、AI を使っても使わなくても、同じところから続けられる。

```
Doc/specs/
  _templates/                 ← ひな形 (spec.md / plan.md / tasks.md)
  006-短い英語の名前/
    spec.md                   ← 1. 何を・なぜ (やること、やらないこと、完了の条件)
    plan.md                   ← 2. どう作るか (方針、変えるファイル、確認のしかた)
    tasks.md                  ← 3. 作業の順番 (チェックリスト)
```

| 段階 | やること | Claude を使うとき | 自分でやるとき |
| --- | --- | --- | --- |
| 1. spec | やりたいことを書き、backlog に 1 行足す | `/spec やりたいこと` | `_templates/spec.md` をコピーして書く |
| 2. plan | コードを読んで作り方を決める | `/plan 006` | `_templates/plan.md` をコピーして書く |
| 3. tasks | plan を小さな作業に分ける | `/tasks 006` | `_templates/tasks.md` をコピーして書く |
| 4. 実装 | tasks を上から順にやり、チェックを付ける | `/implement 006` | tasks.md を見ながら作業する |
| 5. 仕上げ | 確かめて、状態を「完了」にしてコミット | 確認して「コミットして」 | tasks.md の「仕上げ」のとおり |

- 小さな修正 (1 ファイルで終わる、すぐ確かめられる) は spec を作らずに直してよい
- 段階ごとに中身を読んで、違っていたら直してから次へ進む。Claude が書いたものも同じ
- spec の「状態」と backlog の表は、いつも同じ値にする (`未着手` → `着手中` → `完了`、やめたら `見送り`)
- 番号は backlog の一番大きい番号 + 1。3 桁で書く

### Claude Code のコマンド

`.claude/commands/` に置いてある。Claude Code で `/` を打つと出てくる。

| コマンド | 使い方 | できるもの |
| --- | --- | --- |
| `/spec` | `/spec Notes ページに検索を付けたい` | `specs/NNN-名前/spec.md` と backlog の 1 行 |
| `/plan` | `/plan 006` | `plan.md` |
| `/tasks` | `/tasks 006` | `tasks.md` |
| `/implement` | `/implement 006` | コードの変更 (コミットはしない) |
