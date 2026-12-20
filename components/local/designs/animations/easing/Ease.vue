<script setup>
import { ref, computed } from "vue";
import { GridRow, GridColumn, RangeField } from "revuekitz";
import CodeSwitch from "@/components/local/designs/CodeSwitch.vue";

// 一番上の linear は比較用 (ずっと同じ速さ)
const easings = ["linear", "ease", "ease-in", "ease-out", "ease-in-out"];

const playing = ref(false);
const duration = ref(2); // 秒。ゆっくりのほうが違いがわかりやすい

const cssText = computed(
  () => `@keyframes move-right {
  from { translate: 0 0; }
  to { translate: 230px 0; }
}

.ball {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: tomato;
  animation-name: move-right;
  animation-duration: ${duration.value}s;
  animation-iteration-count: infinite;
  animation-direction: alternate;
}

${easings.map((e) => `.${e} { animation-timing-function: ${e}; }`).join("\n")}`,
);

// HTML は値で変わらないので普通の文字列でよい
const htmlText = easings.map((e) => `<div class="ball ${e}"></div>`).join("\n");
</script>
<template>
  <GridRow>
    <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
      <h3>ease / ease-in / ease-out / ease-in-out</h3>
      <p class="revuekitz-ease-hint">
        5 つとも同じ時間でゴールに着きます。違うのは「途中の速さ」だけです。
      </p>
      <div class="revuekitz-ease-rows">
        <!-- 5 つを同時に動かして見比べる -->
        <div v-for="e in easings" :key="e" class="revuekitz-ease-row">
          <span class="revuekitz-ease-name">{{ e }}</span>
          <div class="revuekitz-ease-track">
            <!--
              丸ごとに easing が違うので、CSS の v-bind() (コンポーネントで 1 つの値) ではなく
              :style で 1 つずつ渡す。timing-function は名前の書き換えと関係ないので :style で大丈夫
            -->
            <div
              class="revuekitz-ease-ball"
              :class="{ 'is-playing': playing, 'is-base': e === 'linear' }"
              :style="{ animationTimingFunction: e, animationDuration: `${duration}s` }"
            ></div>
          </div>
        </div>
      </div>
      <CodeSwitch :css="cssText" :html="htmlText" />
    </GridColumn>
    <GridColumn :lg_cols="6" :cols="6" :sm_cols="12" class="design-controls">
      <div class="design-control">
        <!-- マークだけだと読み上げで意味が伝わらないので aria-label を付ける -->
        <span>再生</span>
        <button
          type="button"
          class="revuekitz-ease-play"
          :aria-label="playing ? '停止' : '再生'"
          @click="playing = !playing"
        >
          {{ playing ? "■" : "▶" }}
        </button>
      </div>
      <div class="design-control">
        <label for="ease-duration">時間 {{ duration }}s</label>
        <!-- RangeField は値を文字列で返すので、Number() で数値に直して受け取る -->
        <RangeField
          id="ease-duration"
          min="0.5"
          max="4"
          step="0.5"
          :modelValue="duration"
          @update:modelValue="(v) => (duration = Number(v))"
        />
      </div>
      <ul class="revuekitz-ease-notes">
        <li><code>linear</code>: ずっと同じ速さ (比較用)</li>
        <li><code>ease</code>: ゆっくり出て、速くなり、ゆっくり止まる。省略したときはこれ</li>
        <li><code>ease-in</code>: ゆっくり出て、速いまま止まる</li>
        <li><code>ease-out</code>: 速く出て、ゆっくり止まる。画面に出てくる動きに向いている</li>
        <li><code>ease-in-out</code>: 出だしと止まり際の両方がゆっくり</li>
      </ul>
    </GridColumn>
  </GridRow>
</template>
<style scoped>
.revuekitz-ease-hint {
  font-size: 0.9em;
  color: #666;
}

.revuekitz-ease-rows {
  margin: 16px 0 24px;
  /* 狭い画面では横にスクロールさせる (枠の幅を変えると動く距離がずれるため) */
  overflow-x: auto;
}

.revuekitz-ease-row {
  display: grid;
  grid-template-columns: 100px auto;
  align-items: center;
  column-gap: 12px;
}

.revuekitz-ease-name {
  font-family: monospace;
}

/* 左右の線がスタートとゴール。content-box にして、線の内側をちょうど 260px にする */
.revuekitz-ease-track {
  box-sizing: content-box;
  width: 260px;
  height: 44px;
  border-right: 2px solid #ccc;
  border-left: 2px solid #ccc;
  border-bottom: 1px dashed #ccc;
}

.revuekitz-ease-ball {
  width: 30px;
  height: 30px;
  margin-top: 7px;
  border-radius: 50%;
  background-color: blue;
  background-image: radial-gradient(
    circle at 8px 8px,
    rgb(25 255 255 / 80%),
    rgb(25 255 255 / 40%)
  );
  animation-iteration-count: infinite;
  animation-direction: alternate;
}

/* 比較用の linear は色を変えて見分けやすくする */
.revuekitz-ease-ball.is-base {
  background-color: #999;
  background-image: none;
}

/*
  scoped の中の @keyframes は、Vue が名前を move-right-xxxx のように書き換える。
  CSS の中で書いた名前は一緒に書き換わるが、:style で渡した名前は書き換わらないので、
  アニメーション名はクラスで付ける
*/
.revuekitz-ease-ball.is-playing {
  animation-name: move-right;
}

/* 線の内側 260px - 丸 30px = 230px 動かすと右端 (ゴールの線) で止まる */
@keyframes move-right {
  from { translate: 0 0; }
  to { translate: 230px 0; }
}

.revuekitz-ease-play {
  justify-self: start;
  width: 44px;
  height: 44px;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}

.revuekitz-ease-notes {
  margin: 12px 0 0;
  padding-left: 1.2em;
  font-size: 0.85em;
  line-height: 1.7;
  color: #666;
}
</style>
