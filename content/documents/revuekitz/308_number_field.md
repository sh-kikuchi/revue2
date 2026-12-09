---
title: 【revuekitz】NumberField
description:
category: vue
createdAt: 2024-07-02
updatedAt: 2026-12-08
sortNumber: 308
path: "/documents/revuekitz/308_number_field"
---

<nuxt-content-wrapper>
 
## ■ コンポーネントデモ(demo)
<revue-components component="NumberField"></revue-components>

## ■ 概要（overview）
### コンポーネント名
- NumberField

### レベル (Atomic Design)
-  Atoms（原子）

### カテゴリー（category）
- fields

## ■ データ（data）

### 【props】
- `id` (string): 数値入力フィールドのHTML要素のID属性
- `class` (string): 数値入力フィールドに適用される追加のCSSクラス
- `style` (string): 数値入力フィールドに適用されるインラインスタイル
- `styleReset` (boolean): スタイルをリセットするかどうかを示すフラグ
- `name` (string): 数値入力フィールドのHTML要素のname属性
- `modelValue` (number | `''`, default: `0`): 数値入力フィールドの値。空欄を表すときは`''`を指定します
- `min` (string|number): 数値入力フィールドで許容される最小値
- `max` (string|number): 数値入力フィールドで許容される最大値
- `isDisabled` (boolean): 数値入力フィールドが無効化されているかどうかを示すフラグ
- `isReadonly` (boolean): 数値入力フィールドが読み取り専用であるかどうかを示すフラグ
- `isRequired` (boolean, default: false): 数値入力フィールドを入力必須にするかどうかを示すフラグ

### 【emit】
- `update:modelValue` (value: number | `''`): 入力するたびに発行されるイベント。数値を送り、空欄にしたときは`''`を送ります

### 【computed】
- `bindingClass`: `styleReset`が `true` の場合は `props.class` を返し、それ以外の場合は `revuekitz-number-field ${props.class}` をクラス名として返す

## ■ 使用例（usecase）
```vue

<script setup>
import { NumberField } from 'revuekitz'
import 'revuekitz/dist/style.css'
import { ref } from 'vue'

const numberValue = ref(100)
</script>

<template>
  <NumberField
    id="numberFieldId"
    class="number-field-class"
    :style="{ backgroundColor: '#f0f0f0', border: '1px solid #ccc' }"
    name="number_field_name"
    :min="0"
    :max="7000"
    :isDisabled="false"
    :isReadonly="false"
    :isRequired="false"
    v-model="numberValue"
  />
</template>

```

</nuxt-content-wrapper>
