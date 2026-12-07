<!-- <template>
  <div>
    <NuxtPage />
  </div>
</template> -->
<template>
  <!-- PWA の manifest を <head> に読み込む -->
  <NuxtPwaManifest />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
