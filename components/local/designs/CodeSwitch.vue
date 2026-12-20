<script setup>
// CSS / HTML を切り替えて見せる CodeSnippet。メインは CSS なので最初は CSS を出す
import { ref } from "vue";
import { CodeSnippet } from "revuekitz";

const props = defineProps({
  css: { type: String, required: true },
  html: { type: String, required: true },
});

const lang = ref("css");
</script>
<template>
  <!-- aria-pressed で今どちらが選ばれているかを伝える -->
  <div class="revuekitz-code-switch-buttons">
    <button
      v-for="l in ['css', 'html']"
      :key="l"
      type="button"
      :class="{ 'is-active': lang === l }"
      :aria-pressed="lang === l"
      @click="lang = l"
    >
      {{ l.toUpperCase() }}
    </button>
  </div>
  <CodeSnippet :lang="lang" :code="lang === 'css' ? props.css : props.html" />
</template>
<style scoped>
.revuekitz-code-switch-buttons {
  display: flex;
  gap: 4px;
  margin-bottom: 4px;
}

.revuekitz-code-switch-buttons button {
  padding: 4px 12px;
  border: 1px solid #999;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
}

.revuekitz-code-switch-buttons button.is-active {
  border-color: #333;
  background: #333;
  color: #fff;
}
</style>
