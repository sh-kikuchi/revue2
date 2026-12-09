---
title: 【revuekitz】LoadingLoader
description:
category: vue
createdAt: 2024-07-01
updatedAt: 2026-12-08
sortNumber: 204
path: "/documents/revuekitz/204_loading_loader"
---

<nuxt-content-wrapper>

## ■ コンポーネントデモ(demo)
※　このページをロードしたときと、ボタンを押したとき（2秒間）に出ます。
<revue-components component="LoadingLoader"></revue-components>

## ■ 概要（Overview）
### コンポーネント名
- LoadingLoader

### レベル (Atomic Design)
-  Atoms（原子）

### カテゴリー（Category）
- displays

## ■ データ（Data）

### 【props】
- `show` (boolean, 省略可): 表示・非表示を親から切り替えます。
  - `true` / `false` を指定した場合: その値のとおりに表示・非表示になります（API通信中だけ表示する、など）。
  - 省略した場合: ページの`load`イベントまで表示し、読み込みが終わると自動で消えます。
- `delay` (number, default: `0`): 表示するまでの待ち時間（ミリ秒）。この時間が過ぎてもまだ読み込み中のときだけ表示するので、すぐ終わる処理でのちらつきを防げます。

### 【reactive/ref】
- `pageLoading` (boolean): ページの読み込み中かどうか（`show`を省略したときに使用）
- `visible` (boolean): 実際に表示しているかどうか（`delay`を反映した値）

### 【computed】
- active: `props.show`（省略時は`pageLoading`）から、読み込み中かどうかを判定

表示・非表示はフェードで切り替わります。

## ■ 使用例（Usecase）
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { LoadingLoader } from 'revuekitz'
import 'revuekitz/dist/style.css'

const isLoading = ref(false)

const fetchData = async () => {
  isLoading.value = true
  try {
    await fetch('/api/items')
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <!-- shown until the page load event -->
  <LoadingLoader>
    <span>Loading...</span>
  </LoadingLoader>

  <!-- controlled by the parent, shown only if it takes longer than 300ms -->
  <LoadingLoader :show="isLoading" :delay="300">
    <span>Loading...</span>
  </LoadingLoader>
  <button type="button" @click="fetchData">Fetch</button>
</template>

```

</nuxt-content-wrapper>