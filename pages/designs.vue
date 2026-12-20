<script setup>
import "revuekitz/dist/style.css";
import { PageTitle } from "revuekitz";
import { LayoutWrapper } from "revuekitz";
// タブごとにフォルダを分けている (Images / Colors / Borders / Layouts / Animations)
import ImageEdit from "@/components/local/designs/images/ImageEdit.vue";
import Color from "@/components/local/designs/colors/Color.vue";
import BorderStyle from "@/components/local/designs/borders/BorderStyle.vue";
import Triangle from "@/components/local/designs/borders/Triangle.vue";
import Position from "@/components/local/designs/layouts/Position.vue";
import FlexBox from "@/components/local/designs/layouts/FlexBox.vue";
import HoverTransition from "@/components/local/designs/animations/HoverTransition.vue";
import Keyframes from "@/components/local/designs/animations/Keyframes.vue";
import EasingLinear from "@/components/local/designs/animations/easing/Linear.vue";
import EasingEase from "@/components/local/designs/animations/easing/Ease.vue";
import EasingCubicBezier from "@/components/local/designs/animations/easing/CubicBezier.vue";
import EasingSteps from "@/components/local/designs/animations/easing/Steps.vue";
import { TabPanel } from "revuekitz";
</script>
<template>
  <PageTitle>Designs</PageTitle>
  <LayoutWrapper>
    <TabPanel :tabs="['Images', 'Colors', 'Borders', 'Layouts', 'Animations']" :width="300">
      <template v-slot:content0>
        <ImageEdit />
      </template>
      <template v-slot:content1>
        <Color />
      </template>
      <template v-slot:content2>
        <BorderStyle />
        <Triangle />
      </template>
      <template v-slot:content3>
        <Position />
        <FlexBox />
      </template>
      <template v-slot:content4>
        <!-- section はグローバルのスタイル (RevueComponents.vue) が当たるので div にしている -->
        <div class="design-group">
          <h2 class="design-group-title">transition — 状態の変化をなめらかにする</h2>
          <p class="design-group-lead">
            ホバーなどで値が変わるとき、パッと切り替えずに時間をかけて変化させます。
          </p>
          <div class="design-item"><HoverTransition /></div>
        </div>

        <div class="design-group">
          <h2 class="design-group-title">animation — 動きを自分で作る</h2>
          <p class="design-group-lead">
            きっかけがなくても動かせます。動きの途中の形も @keyframes で自由に決められます。
          </p>
          <div class="design-item"><Keyframes /></div>
        </div>

        <div class="design-group">
          <h2 class="design-group-title">イージング — 速さの変化をつける</h2>
          <p class="design-group-lead">
            同じ時間で同じ距離を動いても、途中の速さで印象が変わります。transition-timing-function /
            animation-timing-function のどちらにも同じ値が使えます。
          </p>
          <div class="design-item"><EasingEase /></div>
          <div class="design-item"><EasingSteps /></div>
          <div class="design-item"><EasingCubicBezier /></div>
          <div class="design-item"><EasingLinear /></div>
        </div>
      </template>
    </TabPanel>
  </LayoutWrapper>
</template>
<style>
/* Animations タブの見出しと区切り */
.design-group + .design-group {
  margin-top: 56px;
}

.design-group-title {
  margin-bottom: 4px;
  padding-bottom: 8px;
  border-bottom: 2px solid #333;
  font-size: 1.3em;
}

.design-group-lead {
  margin-top: 8px;
  font-size: 0.9em;
  color: #666;
}

.design-item + .design-item {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px dashed #ccc;
}

/* ラベルの文字幅に関係なく入力欄の左端を揃える */
.design-controls {
  --label-width: 72px;
  max-width: 420px;
  padding-top: 20px;
}

.design-controls--radio {
  --label-width: 124px;
}

.design-controls--wide {
  --label-width: 204px;
  max-width: none;
}

.design-control {
  display: grid;
  grid-template-columns: var(--label-width) minmax(0, 1fr);
  align-items: center;
  column-gap: 12px;
  min-height: 36px;
  margin-bottom: 8px;
}

.design-control--top {
  align-items: start;
}

.design-control > label {
  margin: 0;
}

.design-control > input[type="range"],
.design-control > input[type="number"],
.design-control > select.revuekitz-select-field {
  box-sizing: border-box;
  width: 100%;
  margin: 0;
}

.design-control > input[type="number"],
.design-control > select.revuekitz-select-field {
  padding: 6px 8px;
  font: inherit;
}

.design-control input[type="color"] {
  flex-shrink: 0;
  justify-self: start;
  margin: 0;
  padding: 0;
}

.design-control input[type="color"]::-webkit-color-swatch-wrapper {
  padding: 0;
}

/* 長いラベルは狭い画面では入力欄の上に置く */
@media screen and (max-width: 480px) {
  .design-controls--wide .design-control {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 4px;
  }
}
</style>
