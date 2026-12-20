<script setup>
import { computed } from "vue";
import "revuekitz/dist/style.css";
import { SelectField } from "revuekitz";
import { GridColumn } from "revuekitz";
import { GridRow } from "revuekitz";
import { LayoutWrapper } from "revuekitz";
import CodeSwitch from "@/components/local/designs/CodeSwitch.vue";

const selectItems = ref([
  { text: "none", value: "none" },
  { text: "hidden", value: "hidden" },
  { text: "solid", value: "solid" },
  { text: "dotted", value: "dotted" },
  { text: "dashed", value: "dashed" },
  { text: "double", value: "double" },
  { text: "groove", value: "groove" },
  { text: "ridge", value: "ridge" },
  { text: "inset", value: "inset" },
  { text: "outset", value: "outset" },
]);

const state = reactive({
  borderTop: "solid",
  borderRight: "solid",
  borderBottom: "solid",
  borderLeft: "solid",
});

const borderStyle = computed(() => {
  return ` border-style: ${state.borderTop} ${state.borderRight} ${state.borderBottom} ${state.borderLeft};`;
});
const cssText = computed(
  () => `.border-line {
  border-width: 5px;
  border-style: ${state.borderTop} ${state.borderRight} ${state.borderBottom} ${state.borderLeft};
}`
);

// HTML は値で変わらないので普通の文字列でよい
const htmlText = `<div class="border-line"></div>`;
</script>
<template>
  <LayoutWrapper>
    <GridRow>
      <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
        <h3>Border Style</h3>
        <div class="outer-border">
          <div class="border-line" :style="borderStyle"></div>
        </div>
        <CodeSwitch :css="cssText" :html="htmlText" />
      </GridColumn>
      <GridColumn :lg_cols="6" :cols="6" :sm_cols="12" class="design-controls">
        <div class="design-control">
          <label>TOP</label>
          <SelectField :options="selectItems" v-model="state.borderTop" />
        </div>
        <div class="design-control">
          <label>Right</label>
          <SelectField :options="selectItems" v-model="state.borderRight" />
        </div>
        <div class="design-control">
          <label>Bottom</label>
          <SelectField :options="selectItems" v-model="state.borderBottom" />
        </div>
        <div class="design-control">
          <label>Left</label>
          <SelectField :options="selectItems" v-model="state.borderLeft" />
        </div>
      </GridColumn>
    </GridRow>
  </LayoutWrapper>
</template>
<style>
.border-line {
  border: 5px;
  width: 200px;
  height: 200px;
  color: rgb(62, 60, 65);
  margin: 0 auto;
  margin-top: 70px;
  margin-bottom: 50px;
}

.outer-border {
  display: flex;
  justify-content: center;
}
</style>
