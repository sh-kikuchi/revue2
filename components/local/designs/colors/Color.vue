<script setup>
import { computed, reactive } from "vue";
import "revuekitz/dist/style.css";
import { RangeField } from "revuekitz";
import { GridColumn } from "revuekitz";
import { GridRow } from "revuekitz";
import { LayoutWrapper } from "revuekitz";
import CodeSwitch from "@/components/local/designs/CodeSwitch.vue";

const state = reactive({
  red: 100,
  green: 100,
  blue: 100,
  opacity: 1,
});

const bindStyle = computed(() => {
  return `
      background-color: rgba(${state.red}, ${state.green}, ${state.blue}, ${state.opacity})
    `;
});
const rgba = computed(() => `rgba(${state.red}, ${state.green}, ${state.blue}, ${state.opacity})`);
const cssText = computed(
  () => `.circle {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  /* 文字色にも背景色にも同じ書き方で使える */
  color: ${rgba.value};
  background-color: ${rgba.value};
}`
);

// HTML は値で変わらないので普通の文字列でよい
const htmlText = `<div class="circle"></div>`;
</script>
<template>
  <LayoutWrapper>
    <GridRow>
      <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
        <h3>Color Palettes</h3>
        <div :style="bindStyle" class="circle"></div>
        <CodeSwitch :css="cssText" :html="htmlText" />
      </GridColumn>
      <GridColumn :lg_cols="6" :cols="6" :sm_cols="12" class="design-controls">
        <div class="design-control">
          <label>Red</label>
          <RangeField min="0" max="255" step="1" width="300" bgColor="red" v-model="state.red" />
        </div>
        <div class="design-control">
          <label>Green</label>
          <RangeField
            min="0"
            max="255"
            step="1"
            width="300"
            bgColor="green"
            v-model="state.green"
          />
        </div>
        <div class="design-control">
          <label>Blue</label>
          <RangeField min="0" max="255" step="1" width="300" bgColor="blue" v-model="state.blue" />
        </div>
        <div class="design-control">
          <label>Opacity</label>
          <RangeField
            min="0"
            max="1"
            step="0.1"
            width="300"
            bgColor="lightgrey"
            v-model="state.opacity"
          />
        </div>
      </GridColumn>
    </GridRow>
  </LayoutWrapper>
</template>
<style>
/* color */
.circle {
  width: 200px;
  height: 200px;
  margin: 0 auto;

  border-radius: 50%;
}
</style>
