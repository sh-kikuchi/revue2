<script setup>
import { computed, ref } from "vue";
import "revuekitz/dist/style.css";
import { RadioField } from "revuekitz";
import { GridColumn } from "revuekitz";
import { GridRow } from "revuekitz";
import { LayoutWrapper } from "revuekitz";
import CodeSwitch from "@/components/local/designs/CodeSwitch.vue";

const display = ref(["block", "flex"]);
const juctifyContent = ref(["center", "space-between", "space-around"]);
const alignItems = ref(["start", "center", "end"]);
const state = reactive({
  display: "block",
  flex: "center",
  flex2: "start",
});

const bindDisplay = computed(() => {
  return `display: ${state.display}; justify-content: ${state.flex}; align-items:  ${state.flex2}`;
});
// block のときは justify-content / align-items が効かないので出さない
const cssText = computed(() =>
  state.display === "flex"
    ? `.flex-parent {
  display: flex;
  justify-content: ${state.flex};
  align-items: ${state.flex2};
}`
    : `.flex-parent {
  display: block;
}`
);

// HTML は値で変わらないので普通の文字列でよい
const htmlText = `<div class="flex-parent">
  <div class="flex-child"></div>
  <div class="flex-child"></div>
  <div class="flex-child"></div>
</div>`;
</script>
<template>
  <LayoutWrapper>
    <GridRow>
      <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
        <h3>Flex Box</h3>
        <div class="mx-auto flex align-center">
          <div class="flex-parent mx-auto" :style="bindDisplay">
            <div class="flex-child"></div>
            <div class="flex-child"></div>
            <div class="flex-child"></div>
          </div>
        </div>

        <CodeSwitch :css="cssText" :html="htmlText" />
      </GridColumn>
      <GridColumn :lg_cols="6" :cols="6" :sm_cols="12" class="design-controls design-controls--radio">
        <div class="design-control design-control--top">
          <div>display:</div>
          <RadioField :items="display" v-model="state.display" />
        </div>
        <div class="design-control design-control--top">
          <div>justify-content:</div>
          <RadioField :items="juctifyContent" v-model="state.flex" accentColor="red" />
        </div>
        <div class="design-control design-control--top">
          <div>align-items:</div>
          <RadioField :items="alignItems" v-model="state.flex2" />
        </div>
      </GridColumn>
    </GridRow>
  </LayoutWrapper>
</template>
<style>
.flex-parent {
  width: 190px;
  height: 190px;
  background: rgb(241, 241, 243);
  border: 1px solid rgb(241, 241, 243);
  margin: 0 auto;
  margin-top: 70px;
  margin-bottom: 50px;
}

.flex-child {
  width: 50px;
  height: 50px;
  padding: 0;
  background-color: rgb(62, 60, 65);
}

.flex-child:nth-child(odd) {
  background-color: gray;
}

/**Revuekitzでも直す */
.revuekitz-radio-field > div {
  width: 150px;
  display: flex;
  align-items: middle;
  padding-bottom: 10px;
}

/**Revuekitzでも直す */
label {
  margin-top: 0;
}
</style>
