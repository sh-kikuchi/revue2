# 002. RevueComponents.vue のグローバルな `section` スタイルを閉じ込める

- 状態: 未着手
- 登録日: 2026-12-09
- 完了日: 
- コミット: 

## 背景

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

## やること

このスタイルを RevueComponents のデモの中だけに効くようにする (`<style scoped>` にする、など)。直したあとは、About とスロットマシンの打ち消しを消せる。

## 気をつけること

`<section>` を使っている他のファイルは、今この margin が効いた状態で見た目ができている。直すと余白が変わるので、1 つずつ見て確認する。

- `pages/index.vue`、`pages/labels.vue`、`pages/walks.vue`
- `components/local/designs/images/ImageEdit.vue`
- `components/local/games/slot/SlotComponent.vue`
- `components/local/projects/` (DigLiveTemplate / GhostPhpTemplate / ProjectCard / RevueKitzTemplate)
- `components/local/sounds/` (CamelotConverter / MusicalScale / Sequencer)

## 完了の条件

- [ ] RevueComponents のデモ (`/documents/revuekitz/*`) の余白が今と同じ
- [ ] 上のファイルを使うページで、余白が崩れていない (崩れたら、そのファイル側で必要な余白を付ける)
- [ ] `pages/about.vue` と `SlotMachine.vue` の打ち消しを消しても見た目が変わらない
