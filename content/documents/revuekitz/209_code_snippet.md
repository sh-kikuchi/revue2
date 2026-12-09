---
title: 【revuekitz】CodeSnippet
description:
category: vue
createdAt: 2026-12-08
updatedAt: 2026-12-08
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
- Molecules（分子）

### カテゴリー（Category）
- displays

言語ラベルとコピーボタン付きで、コードを表示します。コピーボタンを押すと`code`の内容がクリップボードにコピーされ、1.5秒間チェックマークに変わります。

## ■ データ（Data）

### 【props】
- `id` (string): ルート要素のID
- `class` (string): ルート要素のクラス名
- `style` (string | object): ルート要素のスタイル
- `styleReset` (boolean): クラスをリセットするかどうか
- `code` (string, 必須): 表示・コピーするコード
- `lang` (string, default: `''`): ヘッダーに表示する言語名（大文字で表示されます）
- `wrap` (boolean, default: `false`): 長い行を折り返すかどうか
- `headerStyle` (string | object, default: `''`): ヘッダー部分のスタイル。`color`を指定すると、コピーボタンのマークの色も合わせて変わります
- `bodyStyle` (string | object, default: `''`): コード部分のスタイル

### 【emits】
- `copied` (value: string): コピーに成功したとき。コピーした文字列を送ります
- `error` (error: unknown): コピーに失敗したとき（ブラウザがクリップボードへのアクセスを許可しなかった場合など）

### 【reactive/ref】
- `copied` (boolean): コピー直後かどうか（ボタンのマークの切り替えに使用）

### 【computed】
- bindingClass: `props.class`, `props.styleReset`, `props.wrap` の値に基づいてクラス名を設定

### 【注意】
- クリップボードへのコピーは、HTTPS か `localhost` でのみ動作します（ブラウザの制限）。

## ■ 使用例（Usecase）
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CodeSnippet } from 'revuekitz'
import 'revuekitz/dist/style.css'

const message = ref('')
const cssCode = `.box {
  display: flex;
  gap: 8px;
}`
</script>

<template>
  <!-- basic -->
  <CodeSnippet
    lang="bash"
    code="npm install revuekitz"
    @copied="(value: string) => (message = `Copied: ${value}`)"
    @error="() => (message = 'Copy failed')"
  />

  <!-- multiple lines -->
  <CodeSnippet lang="css" :code="cssCode" />

  <!-- wrap long lines -->
  <CodeSnippet lang="text" code="a-very-long-line-without-spaces..." wrap />

  <!-- dark theme with headerStyle / bodyStyle -->
  <CodeSnippet
    lang="bash"
    code="npm run dev"
    :headerStyle="{ color: '#fff', backgroundColor: '#1e293b' }"
    :bodyStyle="{ color: '#e2e8f0', backgroundColor: '#0f172a' }"
  />

  <p v-if="message">{{ message }}</p>
</template>

```

</nuxt-content-wrapper>
