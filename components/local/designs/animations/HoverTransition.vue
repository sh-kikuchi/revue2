<script setup>
import { ref, computed } from "vue";
import { GridRow, GridColumn, ColorField, RadioField, RangeField } from "revuekitz";
import CodeSwitch from "@/components/local/designs/CodeSwitch.vue";

// ColorField で選ぶ色 (元の色 / ホバーしたときの色)
const baseColor = ref("#ed9d65");
const hoverColor = ref("#2e8b57");

const SHADOW = "0 8px 20px rgba(0, 0, 0, 0.3)";

// 変える値ごとに、
//   property: transition-property に入れる名前
//   vars    : ホバーしたときの値。:style は :hover を書けないので、CSS 変数で :hover 側へ渡す
//   css     : コード表示用の 1 行
// 色は ref の値を使うので、presets は computed にして色の変更に追従させる
const presets = computed(() => ({
  色: {
    property: "background-color",
    vars: { "--hover-bg": hoverColor.value },
    css: `background-color: ${hoverColor.value};`,
  },
  大きさ: {
    property: "scale",
    vars: { "--hover-scale": "1.2" },
    css: "scale: 1.2;",
  },
  影: {
    property: "box-shadow",
    vars: { "--hover-shadow": SHADOW },
    css: `box-shadow: ${SHADOW};`,
  },
}));

// RadioField の選択肢は presets のキーをそのまま使う
const targets = Object.keys(presets.value);
const target = ref("色");
const duration = ref(1); // 秒
const delay = ref(0); // 秒。ホバーしてから変化が始まるまでの待ち時間

const current = computed(() => presets.value[target.value]);

// 2 つの箱に共通の値 (色とホバー時の値)。親に置くと中の箱が CSS 変数を受け継ぐ
const stageStyle = computed(() => ({
  "--base-bg": baseColor.value,
  ...current.value.vars,
}));

// 「transition あり」の箱だけに付ける値
const transitionStyle = computed(() => ({
  transitionProperty: current.value.property,
  transitionDuration: `${duration.value}s`,
  transitionDelay: `${delay.value}s`,
}));

const cssText = computed(
  () => `.box {
  width: 100px;
  height: 100px;
  border-radius: 10px;
  background-color: ${baseColor.value};
  transition-property: ${current.value.property};
  transition-duration: ${duration.value}s;
  transition-delay: ${delay.value}s;
}

.box:hover {
  ${current.value.css}
}`,
);

// HTML は値で変わらないので普通の文字列でよい
const htmlText = `<div class="box"></div>`;
</script>
<template>
  <GridRow>
    <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
      <h3>transition</h3>
      <p class="revuekitz-hover-transition-hint">
        枠にマウスを乗せる (スマホはタップ) と、2 つの箱が同時に変わります。<br />
        左はパッと切り替わり、右は時間をかけて変わります。
      </p>
      <!-- 親の枠でホバーを受けて、中の 2 つを同時に変える。tabindex="0" でキーボードやタップでも動く -->
      <div class="revuekitz-hover-transition-stage" :style="stageStyle" tabindex="0">
        <div class="revuekitz-hover-transition-item">
          <div class="revuekitz-hover-transition-box">なし</div>
          <span class="revuekitz-hover-transition-label">transition なし</span>
        </div>
        <div class="revuekitz-hover-transition-item">
          <div class="revuekitz-hover-transition-box" :style="transitionStyle">あり</div>
          <span class="revuekitz-hover-transition-label">transition あり</span>
        </div>
      </div>
      <CodeSwitch :css="cssText" :html="htmlText" />
    </GridColumn>
    <GridColumn :lg_cols="6" :cols="6" :sm_cols="12" class="design-controls design-controls--radio">
      <div class="design-control design-control--top">
        <div>変える値</div>
        <RadioField name="ht-target" :items="targets" v-model="target" />
      </div>
      <div class="design-control">
        <label for="ht-duration">時間 {{ duration }}s</label>
        <!-- RangeField は値を文字列で返すので、Number() で数値に直して受け取る -->
        <RangeField
          id="ht-duration"
          min="0.1"
          max="3"
          step="0.1"
          :modelValue="duration"
          @update:modelValue="(v) => (duration = Number(v))"
        />
      </div>
      <div class="design-control">
        <label for="ht-delay">待ち時間 {{ delay }}s</label>
        <RangeField
          id="ht-delay"
          min="0"
          max="2"
          step="0.1"
          :modelValue="delay"
          @update:modelValue="(v) => (delay = Number(v))"
        />
      </div>
      <div class="design-control">
        <label>元の色</label>
        <ColorField v-model="baseColor" />
      </div>
      <!-- ホバー後の色は「色」を選んだときだけ使うので、そのときだけ出す -->
      <div v-if="target === '色'" class="design-control">
        <label>ホバー後の色</label>
        <ColorField v-model="hoverColor" />
      </div>
      <p class="revuekitz-hover-transition-note">
        待ち時間は、マウスを外して元に戻るときにもかかります。
      </p>
    </GridColumn>
  </GridRow>
</template>
<style scoped>
.revuekitz-hover-transition-hint,
.revuekitz-hover-transition-note {
  font-size: 0.9em;
  color: #666;
}

.revuekitz-hover-transition-stage {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin: 16px 0 24px;
  padding: 32px 16px 16px;
  border: 1px dashed #ccc;
  border-radius: 10px;
  cursor: pointer;
}

.revuekitz-hover-transition-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.revuekitz-hover-transition-box {
  display: grid;
  place-items: center;
  width: 100px;
  height: 100px;
  border-radius: 10px;
  background-color: var(--base-bg);
  color: #fff;
  font-weight: bold;
}

/* --hover-bg がない (色以外を選んでいる) ときは元の色のまま */
.revuekitz-hover-transition-stage:hover .revuekitz-hover-transition-box,
.revuekitz-hover-transition-stage:focus .revuekitz-hover-transition-box {
  background-color: var(--hover-bg, var(--base-bg));
  scale: var(--hover-scale, 1);
  box-shadow: var(--hover-shadow, none);
}

.revuekitz-hover-transition-label {
  font-size: 0.85em;
  font-family: monospace;
}
</style>
