---
title: 【revuekitz】CodeSnippet
description:
category: vue
createdAt: 2026-12-06
updatedAt: 2026-12-06
sortNumber: 209
path: "/documents/revuekitz/209_code_snippet"
---

<nuxt-content-wrapper>
 
## ■ コンポーネントデモ(demo)
<revue-components component="CodeSnippet"></revue-components>

## ■ 概要（Overview）
### コンポーネント名
- CodeSnippet

### レベル (Atomic Design)
-  Molecules（分子）

### カテゴリー（Category）
- displays

## ■ データ（Data）

### 【reactive/ref】
- `copied` (boolean): コピー直後かどうか。`true` の間はボタンがチェックマークになり、1.5秒後に `false` に戻る (Whether the code was just copied)

### 【props】
- `code` (string, 必須): 表示・コピーするコード (The code to display and copy)
- `lang` (string): ヘッダーに表示する言語名（例: `'css'`、`'js'`。デフォルト: `''`）(Language label shown in the header)
- `wrap` (boolean): 長い行を折り返して表示する（デフォルト: `false`）(Wrap long lines instead of scrolling)
- `headerStyle` (string | object): ヘッダー部分（言語名とコピーボタン）のスタイル。`color` を変えるとコピーボタンのマークの色も変わる (Inline style of the header)
- `bodyStyle` (string | object): コード部分のスタイル (Inline style of the code area)
- `style` / `class`: 一番外側の要素に付く（角丸・余白・幅など全体の枠に使う）(Applied to the root element)

### 【methods】
- `copy`: `navigator.clipboard.writeText` で `code` をクリップボードにコピーする。コピーできない環境（HTTP など）ではアラートを表示

## ■ 使用例（Usecase）
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CodeSnippet } from 'revuekitz'
import 'revuekitz/dist/style.css' 

const cssText = ref(`.box {
  display: flex;
  justify-content: center;
}`)
</script>

<template>
  <CodeSnippet lang="css" :code="cssText" />

  <!-- 長い文字列は wrap で折り返す -->
  <CodeSnippet code="aB3$kL9...（長い文字列）" wrap />

  <!-- ヘッダーとコード部分のスタイルを変える -->
  <CodeSnippet
    lang="css"
    :code="cssText"
    headerStyle="background-color: #2d2d2d; color: #fff;"
    :bodyStyle="{ backgroundColor: '#1e1e1e', color: '#d4d4d4' }"
  />
</template>

```

## ■ 補足（Notes）
- クリップボードへのコピーは HTTPS または localhost でのみ動作します。

</nuxt-content-wrapper>
