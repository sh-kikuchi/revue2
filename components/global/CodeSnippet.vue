<script setup>
import { ref, onBeforeUnmount } from "vue";

const props = defineProps({
  code: { type: String, required: true },
  lang: { type: String, default: "" },
  wrap: { type: Boolean, default: false }, // 長い文字列を折り返す
  // 各パーツに当てる任意のスタイル（文字列・オブジェクトどちらも可）
  headerStyle: { type: [String, Object], default: "" },
  bodyStyle: { type: [String, Object], default: "" },
});

const copied = ref(false);
let timer = null;

const copy = async () => {
  try {
    await navigator.clipboard.writeText(props.code);
    copied.value = true;
    clearTimeout(timer);
    timer = setTimeout(() => (copied.value = false), 1500);
  } catch (e) {
    alert("コピーできませんでした");
  }
};

onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="revuekitz-code-snippet" :class="{ 'revuekitz-code-snippet-wrap': wrap }">
    <div class="revuekitz-code-snippet-header" :style="headerStyle">
      <span class="revuekitz-code-snippet-lang">{{ lang }}</span>
      <button
        type="button"
        class="revuekitz-code-snippet-copy"
        :aria-label="copied ? 'Copied' : 'Copy'"
        :title="copied ? 'Copied!' : 'Copy'"
        @click="copy"
      >
        <!-- コピー済み: チェックマーク -->
        <svg v-if="copied" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <!-- 通常: 2枚重なった四角（コピーのマーク） -->
        <svg v-else viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <rect
            x="8" y="8" width="12" height="12" rx="2"
            fill="none" stroke="currentColor" stroke-width="2"
          />
          <path
            d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"
            fill="none" stroke="currentColor" stroke-width="2"
          />
        </svg>
      </button>
    </div>
    <pre class="revuekitz-code-snippet-body" :style="bodyStyle"><code>{{ code }}</code></pre>
  </div>
</template>

<style>
.revuekitz-code-snippet {
  color: #000;
  margin-top: 10px;
  border-radius: 6px;
  overflow: hidden;
}

.revuekitz-code-snippet-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 8px;
  font-size: 12px;
  background-color: rgb(205, 213, 222);
}

.revuekitz-code-snippet-wrap .revuekitz-code-snippet-body {
  white-space: pre-wrap;
  word-break: break-all;
}

.revuekitz-code-snippet-lang {
  text-transform: uppercase;
}

.revuekitz-code-snippet-body,
.revuekitz-code-snippet-body code {
  color: inherit; /* グローバルな pre / code の色指定を打ち消す */
}

.revuekitz-code-snippet-body {
  margin: 0;
  background-color: rgb(225, 231, 238);
  padding: 12px;
  overflow-x: auto;
  font-size: 12px;
  line-height: 1.6;
}

.revuekitz-code-snippet-copy {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  cursor: pointer;
  border: none;
  border-radius: 4px;
  color: inherit; /* headerStyle の color に合わせてマークの色も変わる */
  background: transparent;
}

/* ヘッダーの文字色を薄く敷くので、暗い背景でも見える */
.revuekitz-code-snippet-copy:hover,
.revuekitz-code-snippet-copy:focus-visible {
  background: color-mix(in srgb, currentColor 15%, transparent);
}
</style>