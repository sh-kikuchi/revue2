<script setup>
// steps(段数, start / end)
//   段数: 何段階でカクカク進むか
//   start: 各段の最初でジャンプする (動き出した瞬間に 1 段目へ進む)
//   end  : 各段の最後でジャンプする (最初の段で少し待ってから進む。省略時はこちら)
import { ref, computed } from "vue";
import { GridRow, GridColumn, RangeField, RadioField } from "revuekitz";
import CodeSwitch from "@/components/local/designs/CodeSwitch.vue";

const stepCount = ref(4);
const jumpItems = [
  { text: "end (省略時)", value: "end" },
  { text: "start", value: "start" },
];
const jump = ref("end");

const steps = computed(() => `steps(${stepCount.value}, ${jump.value})`);

const playing = ref(false);

// 丸が止まる位置の目盛り。0 段目〜段数 の (段数 + 1) 個
// 線の内側 260px、丸 30px なので、丸の中心は 15px 〜 245px を動く
const ticks = computed(() =>
  Array.from({ length: stepCount.value + 1 }, (_, k) => 15 + (230 * k) / stepCount.value),
);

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
  animation-duration: 3s;
  animation-iteration-count: infinite;
  animation-timing-function: ${steps.value};
}`,
);

// HTML は値で変わらないので普通の文字列でよい
const htmlText = `<div class="ball"></div>`;
</script>
<template>
  <GridRow>
    <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
      <h3>steps()</h3>
      <p class="revuekitz-steps-hint">
        なめらかに動かず、目盛りの位置にカクカク飛びます。時計の秒針やパラパラ漫画のような動きに使います。
      </p>
      <div class="revuekitz-steps-rows">
        <!-- 比較用。同じ時間で、なめらかに動く -->
        <div class="revuekitz-steps-row">
          <span class="revuekitz-steps-name">linear</span>
          <div class="revuekitz-steps-track">
            <div class="revuekitz-steps-ball is-base" :class="{ 'is-playing': playing }"></div>
          </div>
        </div>
        <div class="revuekitz-steps-row">
          <span class="revuekitz-steps-name">{{ steps }}</span>
          <div class="revuekitz-steps-track">
            <span
              v-for="(x, k) in ticks"
              :key="k"
              class="revuekitz-steps-tick"
              :style="{ left: `${x}px` }"
            ></span>
            <div class="revuekitz-steps-ball" :class="{ 'is-playing': playing }"></div>
          </div>
        </div>
      </div>
      <CodeSwitch :css="cssText" :html="htmlText" />
    </GridColumn>
    <GridColumn :lg_cols="6" :cols="6" :sm_cols="12" class="design-controls design-controls--radio">
      <div class="design-control">
        <!-- マークだけだと読み上げで意味が伝わらないので aria-label を付ける -->
        <span>再生</span>
        <button
          type="button"
          class="revuekitz-steps-play"
          :aria-label="playing ? '停止' : '再生'"
          @click="playing = !playing"
        >
          {{ playing ? "■" : "▶" }}
        </button>
      </div>
      <div class="design-control">
        <label for="steps-count">段数 {{ stepCount }}</label>
        <!-- RangeField は値を文字列で返すので、Number() で数値に直して受け取る -->
        <RangeField
          id="steps-count"
          min="1"
          max="10"
          step="1"
          :modelValue="stepCount"
          @update:modelValue="(v) => (stepCount = Number(v))"
        />
      </div>
      <div class="design-control design-control--top">
        <div>ジャンプの位置</div>
        <RadioField name="steps-jump" :items="jumpItems" v-model="jump" />
      </div>
      <ul class="revuekitz-steps-notes">
        <li><code>end</code>: 左端の目盛りから始まり、右端の目盛りには止まらない</li>
        <li><code>start</code>: 動き出した瞬間に 1 段進むので、左端の目盛りには止まらない</li>
      </ul>
    </GridColumn>
  </GridRow>
</template>
<style scoped>
.revuekitz-steps-hint {
  font-size: 0.9em;
  color: #666;
}

.revuekitz-steps-rows {
  margin: 16px 0 24px;
  /* 狭い画面では横にスクロールさせる (枠の幅を変えると動く距離がずれるため) */
  overflow-x: auto;
}

.revuekitz-steps-row {
  display: grid;
  grid-template-columns: 130px auto;
  align-items: center;
  column-gap: 12px;
}

.revuekitz-steps-name {
  font-family: monospace;
  font-size: 0.9em;
}

/* 左右の線がスタートとゴール。content-box にして、線の内側をちょうど 260px にする */
.revuekitz-steps-track {
  position: relative;
  box-sizing: content-box;
  width: 260px;
  height: 44px;
  border-right: 2px solid #ccc;
  border-left: 2px solid #ccc;
  border-bottom: 1px dashed #ccc;
}

/* 丸が止まる位置 (丸の中心) の目盛り */
.revuekitz-steps-tick {
  position: absolute;
  bottom: 0;
  width: 2px;
  height: 10px;
  margin-left: -1px;
  background-color: #ff6fa8;
}

.revuekitz-steps-ball {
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
  /* 組み立てた steps(...) を渡す。段数や start / end が変わると自動で反映される */
  animation-timing-function: v-bind(steps);
  /* start / end の違いが見えるように、往復させず左端から毎回やり直す */
  animation-duration: 3s;
  animation-iteration-count: infinite;
}

/* 比較用の linear は色を変えて見分けやすくする */
.revuekitz-steps-ball.is-base {
  background-color: #999;
  background-image: none;
  animation-timing-function: linear;
}

/*
  scoped の中の @keyframes は、Vue が名前を move-right-xxxx のように書き換える。
  CSS の中で書いた名前は一緒に書き換わるので、アニメーション名はクラスで付ける
*/
.revuekitz-steps-ball.is-playing {
  animation-name: move-right;
}

/* 線の内側 260px - 丸 30px = 230px 動かすと右端 (ゴールの線) で止まる */
@keyframes move-right {
  from { translate: 0 0; }
  to { translate: 230px 0; }
}

.revuekitz-steps-play {
  justify-self: start;
  width: 44px;
  height: 44px;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}

.revuekitz-steps-notes {
  margin: 12px 0 0;
  padding-left: 1.2em;
  font-size: 0.85em;
  line-height: 1.7;
  color: #666;
}
</style>
