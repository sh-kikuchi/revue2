<script setup lang="ts">
import { computed, ref, reactive, watch } from "vue";
import "revuekitz/dist/style.css";
import {
  ColorField,
  FileField,
  NumberField,
  SelectField,
  RangeField,
  GridColumn,
  GridRow,
  LayoutWrapper,
} from "revuekitz";
import CodeSwitch from "@/components/local/designs/CodeSwitch.vue";

/* ====== ブレンドモード選択 ====== */
const selectItems = ref([
  { text: "normal", value: "normal" },
  { text: "multiply", value: "multiply" },
  { text: "screen", value: "screen" },
  { text: "overlay", value: "overlay" },
  { text: "darken", value: "darken" },
  { text: "lighten", value: "lighten" },
  { text: "color-dodge", value: "color-dodge" },
  { text: "color-burn", value: "color-burn" },
  { text: "hard-light", value: "hard-light" },
  { text: "soft-light", value: "soft-light" },
  { text: "difference", value: "difference" },
  { text: "hue", value: "hue" },
  { text: "saturation", value: "saturation" },
  { text: "color", value: "color" },
  { text: "luminosity", value: "luminosity" },
]);

/* ====== 状態管理 ====== */
const state = reactive({
  blendMode: "normal",
  imgColor: "#ffffff",
  hue: 0,
  brightness: 100,
  saturate: 100,
  contrast: 100,
  grayscale: 0,
  sepia: 0,
  invert: 0,
  opacity: 100,
  blur: 0,
  shadowX: 0,
  shadowY: 0,
  shadowBlur: 0,
  shadowColor: "#ffffff",
  url: "",
});

const fileData = ref<File[]>([]);

/* ====== ファイル選択時に URL 作成 ====== */
watch(fileData, (newFiles: File[]) => {
  const firstFile = newFiles[0];
  if (firstFile) {
    state.url = URL.createObjectURL(firstFile); // firstFile は確実に MyFile（Blob）型
  } else {
    state.url = "";
  }
});

/* ====== 背景スタイルの計算 ====== */
const backgroundBlend = computed(() => {
  return `background-image: url(${state.url});
          background-color: ${state.imgColor};
          background-blend-mode: ${state.blendMode};
          filter: brightness(${state.brightness}%) 
                  saturate(${state.saturate}%) 
                  contrast(${state.contrast}%) 
                  hue-rotate(${state.hue}deg) 
                  grayscale(${state.grayscale}%) 
                  sepia(${state.sepia}%) 
                  invert(${state.invert}%) 
                  opacity(${state.opacity}%) 
                  blur(${state.blur}px) 
                  drop-shadow(${state.shadowX}px ${state.shadowY}px ${state.shadowBlur}px ${state.shadowColor});`;
});

/* ====== コピー用 CSS ====== */
// 選択した画像の URL は blob: なので、貼り付け先で差し替えるプレースホルダにする
const cssText = computed(
  () => `.image {
  background-image: url("your-image.png");
  background-color: ${state.imgColor};
  background-blend-mode: ${state.blendMode};
  filter: brightness(${state.brightness}%)
    saturate(${state.saturate}%)
    contrast(${state.contrast}%)
    hue-rotate(${state.hue}deg)
    grayscale(${state.grayscale}%)
    sepia(${state.sepia}%)
    invert(${state.invert}%)
    opacity(${state.opacity}%)
    blur(${state.blur}px)
    drop-shadow(${state.shadowX}px ${state.shadowY}px ${state.shadowBlur}px ${state.shadowColor});
}`
);

// HTML は値で変わらないので普通の文字列でよい
const htmlText = `<div class="image"></div>`;
</script>

<template>
  <LayoutWrapper>
    <GridRow>
      <!-- 左側: プレビュー -->
      <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
        <div class="pa-2">
          <h2>背景画像エフェクト</h2>
          <div>画像プレビュー</div>
          <div class="mx-auto mt-2" style="margin-bottom: 10px">
            <FileField v-model="fileData">ファイル選択</FileField>
          </div>
          <div class="blend-mode-area mx-auto" :style="backgroundBlend"></div>
          <CodeSwitch :css="cssText" :html="htmlText" />
        </div>
      </GridColumn>

      <!-- 右側: コントロールパネル -->
      <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
        <div class="pa-2 design-controls design-controls--wide">
          <section>
            <div class="design-control">
              <label>背景画像色</label>
              <div class="color-value">
                <ColorField v-model="state.imgColor" />
                <span>background-color: {{ state.imgColor }}</span>
              </div>
            </div>
            <div class="design-control">
              <label>ブレンドモード</label>
              <SelectField :options="selectItems" v-model="state.blendMode" />
            </div>
          </section>

          <section>
            <h3>filter</h3>
            <div class="design-control">
              <label>filter: brightness({{ state.brightness }}%);</label>
              <RangeField
                min="0"
                max="300"
                step="1"
                width="300"
                bgColor="lightgrey"
                v-model="state.brightness"
              />
            </div>
            <div class="design-control">
              <label>filter: saturate({{ state.saturate }}%);</label>
              <RangeField
                min="0"
                max="300"
                step="1"
                width="300"
                bgColor="lightgrey"
                v-model="state.saturate"
              />
            </div>
            <div class="design-control">
              <label>filter: contrast({{ state.contrast }}%);</label>
              <RangeField
                min="0"
                max="300"
                step="1"
                width="300"
                bgColor="lightgrey"
                v-model="state.contrast"
              />
            </div>
            <div class="design-control">
              <label>filter: hue-rotate({{ state.hue }}deg);</label>
              <RangeField
                min="0"
                max="360"
                step="1"
                width="300"
                bgColor="lightgrey"
                v-model="state.hue"
              />
            </div>
            <div class="design-control">
              <label>filter: grayscale({{ state.grayscale }}%);</label>
              <RangeField
                min="0"
                max="100"
                step="1"
                width="300"
                bgColor="lightgrey"
                v-model="state.grayscale"
              />
            </div>
            <div class="design-control">
              <label>filter: sepia({{ state.sepia }}%);</label>
              <RangeField
                min="0"
                max="100"
                step="1"
                width="300"
                bgColor="lightgrey"
                v-model="state.sepia"
              />
            </div>
            <div class="design-control">
              <label>filter: invert({{ state.invert }}%);</label>
              <RangeField
                min="0"
                max="100"
                step="1"
                width="300"
                bgColor="lightgrey"
                v-model="state.invert"
              />
            </div>
          </section>

          <section>
            <h3>shadow</h3>
            <div class="mb-2">
              drop-shadow({{ state.shadowX }}px {{ state.shadowY }}px {{ state.shadowBlur }}px
              {{ state.shadowColor }});
            </div>
            <div class="design-control">
              <label>X軸方向</label>
              <RangeField
                min="0"
                max="50"
                step="1"
                width="300"
                bgColor="lightgrey"
                v-model="state.shadowX"
              />
            </div>
            <div class="design-control">
              <label>Y軸方向</label>
              <RangeField
                min="0"
                max="50"
                step="1"
                width="300"
                bgColor="lightgrey"
                v-model="state.shadowY"
              />
            </div>
            <div class="design-control">
              <label>影のぼかし半径</label>
              <NumberField width="300" v-model="state.shadowBlur" />
            </div>
            <div class="design-control">
              <label>影の色</label>
              <ColorField v-model="state.shadowColor" />
            </div>
          </section>
        </div>
      </GridColumn>
    </GridRow>
  </LayoutWrapper>
</template>

<style scoped>
.blend-mode-area {
  width: 300px;
  height: 300px;
  background-repeat: no-repeat;
  background-size: contain;
  border: 1px dotted black;
}
.revuekitz-file-field {
  display: inline-block;
}
.color-value {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
</style>
