---
title: 【revuekitz】EditableTable
description:
category: vue
createdAt: 2026-12-08
updatedAt: 2026-12-08
sortNumber: 702
path: "/documents/revuekitz/702_editable_table"
---

<nuxt-content-wrapper>

## ■ コンポーネントデモ(demo)
<revue-components component="EditableTable"></revue-components>

## ■ 概要（Overview）
### コンポーネント名
- EditableTable

### レベル (Atomic Design)
- Organisms（有機体）

### カテゴリー（category）
- tables

セルを直接編集できるテーブルです。行の追加・削除ができ、行のデータは`v-model`で親とつながります。各セルの入力欄には、列の`type`に応じて RevueKitz の Field コンポーネントが使われます。

| `type` | 使われるコンポーネント |
|---|---|
| `'text'`（省略時） | TextField |
| `'number'` | NumberField |
| `'date'` | DateField |
| `'textarea'` | MultiLineField（3行） |

## ■ データ（Data）

### 【props】
- `id` (string): ルート要素のID
- `class` (string): ルート要素のクラス名
- `style` (string | object): ルート要素のスタイル
- `styleReset` (boolean): クラスをリセットするかどうか
- `columns` (Column[], 必須): 列の定義
  - `key` (string): 行データのキー
  - `label` (string): ヘッダーに表示する名前。入力欄の`aria-label`にも使われます
  - `type` (`'text'` | `'number'` | `'date'` | `'textarea'`, 省略可): 入力欄の種類
- `modelValue` (Row[], 必須): 行のデータ。`v-model`で指定します

### 【型（Types）】
列と行の型は`revuekitz`から読み込めます。
```ts
import type { EditableTableColumn, EditableTableRow } from 'revuekitz'
```
- `EditableTableColumn`: `{ key: string; label: string; type?: 'text' | 'number' | 'date' | 'textarea' }`
- `EditableTableRow`: `Record<string, string | number>`

### 【methods】
- `addRow`: `columns`の`key`ごとに空文字（`''`）を入れた行を末尾に追加
- `removeRow(index)`: 指定した行を削除

### 【行の key について】
- 行に`id`がある場合は、それを行の key として使います。
- `id`がない場合は、自動で key を割り当てます。親のデータに`id`を書き足すことはありません。
- 行のオブジェクトを丸ごと入れ替えると（APIから再取得したときなど）、自動の key も新しくなります。再取得しても行の状態を保ちたい場合は、データに`id`を入れてください。

### 【注意】
- `number`の列で、追加したばかりの行（値が`''`）は、開発時に NumberField の型の警告が出ます。動作には影響ありません。
- `number`の列の値は、入力欄からフォーカスが外れたときに更新されます。

## ■ 使用例（Usage Example）

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { EditableTable } from 'revuekitz'
import type { EditableTableColumn, EditableTableRow } from 'revuekitz'
import 'revuekitz/dist/style.css'

const columns: EditableTableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'age', label: 'Age', type: 'number' },
  { key: 'birthday', label: 'Birthday', type: 'date' },
  { key: 'memo', label: 'Memo', type: 'textarea' }
]

const rows = ref<EditableTableRow[]>([
  { id: 1, name: 'Alice', age: 20, birthday: '2006-04-01', memo: '' },
  { id: 2, name: 'Bob', age: 25, birthday: '2001-10-15', memo: 'Team leader' }
])
</script>

<template>
  <EditableTable
    id="editableTableId"
    class="editable-table-class"
    :styleReset="false"
    :columns="columns"
    v-model="rows"
  />

  <pre>{{ rows }}</pre>
</template>

```

</nuxt-content-wrapper>
