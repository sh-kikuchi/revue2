<script setup>
import { ref, computed } from "vue";
import { GridRow, GridColumn, RangeField } from "revuekitz";
import CodeSwitch from "@/components/local/designs/CodeSwitch.vue";

/*
  ■ 制御点とは
  cubic-bezier() は「時間 (横軸) と進み具合 (縦軸) のグラフ」を 1 本の曲線で描く。
  端の 2 点は決まっている: スタート (0, 0) と ゴール (1, 1)。
  その間をどう曲がるかを決めるのが制御点。曲線は制御点を通らず、磁石のように引っぱられて曲がる。
    - 制御点1 (x1, y1): スタートを出るとき、曲線がどちらへ向かうか
    - 制御点2 (x2, y2): ゴールに着くとき、曲線がどちらから入ってくるか
*/
// 初期値。リセットでもこの値に戻す
const DEFAULTS = { x1: 0, y1: 0, x2: 0, y2: 0 };

const x1 = ref(DEFAULTS.x1);
const y1 = ref(DEFAULTS.y1);
const x2 = ref(DEFAULTS.x2);
const y2 = ref(DEFAULTS.y2);

const reset = () => {
  x1.value = DEFAULTS.x1;
  y1.value = DEFAULTS.y1;
  x2.value = DEFAULTS.x2;
  y2.value = DEFAULTS.y2;
};

// スライダーの設定。ラベル・範囲・値をまとめて v-for で並べる
const controls = [
  { id: "cb-x1", label: "x1", model: x1, min: 0, max: 1, note: "制御点1 の時間" },
  { id: "cb-y1", label: "y1", model: y1, min: -1, max: 2.5, note: "制御点1 の進み具合" },
  { id: "cb-x2", label: "x2", model: x2, min: 0, max: 1, note: "制御点2 の時間" },
  { id: "cb-y2", label: "y2", model: y2, min: -1, max: 2.5, note: "制御点2 の進み具合" },
];

// v-bind() に渡す文字列
const easing = computed(() => `cubic-bezier(${x1.value}, ${y1.value}, ${x2.value}, ${y2.value})`);

// 画面のグラフ用。0〜1 を 0〜100 に拡大して描く
// SVG は下に行くほど y が大きいので、進み具合の y は符号を反転する
const gx = (x) => x * 100;
const gy = (y) => -y * 100;
const p1 = computed(() => ({ x: gx(x1.value), y: gy(y1.value) }));
const p2 = computed(() => ({ x: gx(x2.value), y: gy(y2.value) }));
const curvePath = computed(
  () => `M 0 0 C ${p1.value.x} ${p1.value.y}, ${p2.value.x} ${p2.value.y}, 100 -100`,
);

const cssText = computed(
  () => `.track {
  box-sizing: border-box;
  width: 256px;
  padding: 8px;
  border-radius: 40px;
  background-color: wheat;
}

.ball {
  display: block;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: tomato;
  transition: translate 0.8s ${easing.value};
}

.track:hover .ball,
.track:focus .ball {
  translate: 176px 0;
}`,
);

// HTML は値で変わらないので普通の文字列でよい
const htmlText = `<div class="track" tabindex="0">
  <span class="ball"></span>
</div>`;
</script>
<template>
  <GridRow>
    <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
      <h3>cubic-bezier()</h3>
      <p class="revuekitz-cubic-bezier-hint">枠にマウスを乗せる (スマホはタップ) と動きます</p>
      <!-- tabindex="0" でフォーカスできるようにし、キーボードやタップでも動かせるようにする -->
      <div class="revuekitz-cubic-bezier-track" tabindex="0">
        <span class="revuekitz-cubic-bezier-ball"></span>
      </div>
      <!-- CSS / HTML の切り替え (メインは CSS) -->
      <CodeSwitch :css="cssText" :html="htmlText" />
    </GridColumn>
    <GridColumn :lg_cols="6" :cols="6" :sm_cols="12" class="design-controls">
      <!-- スライダーに合わせて動くグラフ。横 = 時間、縦 = 進み具合 -->
      <svg
        class="revuekitz-cubic-bezier-graph"
        viewBox="-15 -160 130 230"
        role="img"
        :aria-label="`${easing} のグラフ`"
      >
        <!-- 0〜1 の枠 -->
        <rect x="0" y="-100" width="100" height="100" class="revuekitz-cubic-bezier-frame" />
        <!-- 軸 (横 = 時間、縦 = 進み具合) -->
        <line x1="0" y1="0" x2="110" y2="0" class="revuekitz-cubic-bezier-axis" />
        <line x1="0" y1="0" x2="0" y2="-110" class="revuekitz-cubic-bezier-axis" />
        <!-- 制御点への補助線 -->
        <line x1="0" y1="0" :x2="p1.x" :y2="p1.y" class="revuekitz-cubic-bezier-handle" />
        <line x1="100" y1="-100" :x2="p2.x" :y2="p2.y" class="revuekitz-cubic-bezier-handle" />
        <!-- 曲線 -->
        <path :d="curvePath" class="revuekitz-cubic-bezier-curve" />
        <!-- スタート・ゴール -->
        <circle cx="0" cy="0" r="3" class="revuekitz-cubic-bezier-end" />
        <circle cx="100" cy="-100" r="3" class="revuekitz-cubic-bezier-end" />
        <!-- 制御点 -->
        <circle :cx="p1.x" :cy="p1.y" r="3.5" class="revuekitz-cubic-bezier-point" />
        <circle :cx="p2.x" :cy="p2.y" r="3.5" class="revuekitz-cubic-bezier-point" />
        <text :x="p1.x + 5" :y="p1.y + 2">1</text>
        <text :x="p2.x + 5" :y="p2.y + 2">2</text>
        <text x="-2" y="10">0</text>
        <text x="88" y="10">時間 1</text>
        <text x="-12" y="-98">1</text>
      </svg>
            <div v-for="c in controls" :key="c.id" class="design-control">
        <label :for="c.id">
          {{ c.label }} <span class="revuekitz-cubic-bezier-value">{{ c.model.value }}</span>
        </label>
        <!-- RangeField は値を文字列で返すので、Number() で数値に直して受け取る -->
        <RangeField
          :id="c.id"
          :min="c.min"
          :max="c.max"
          step="0.05"
          :modelValue="c.model.value"
          @update:modelValue="(v) => (c.model.value = Number(v))"
        />
      </div>
      <button type="button" class="revuekitz-cubic-bezier-reset" @click="reset">リセット</button>
    </GridColumn>
  </GridRow>
</template>
<style scoped>
.revuekitz-cubic-bezier-reset {
  margin-top: 8px;
  padding: 6px 16px;
  cursor: pointer;
}

.revuekitz-cubic-bezier-hint {
  font-size: 0.9em;
  color: #666;
}

.revuekitz-cubic-bezier-track {
  box-sizing: border-box;
  width: 256px;
  margin: 16px auto 24px;
  padding: 8px;
  border-radius: 40px;
  background-color: wheat;
  cursor: pointer;
}

.revuekitz-cubic-bezier-ball {
  display: block;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: tomato;
  /* 0.3s だと行き過ぎが見えにくいので少し長めにしている */
  transition: translate 0.8s v-bind(easing);
}

/* 枠の幅 256px - 余白 8px * 2 - 丸 64px = 176px 動かすと右端ぴったりに止まる */
.revuekitz-cubic-bezier-track:hover .revuekitz-cubic-bezier-ball,
.revuekitz-cubic-bezier-track:focus .revuekitz-cubic-bezier-ball {
  translate: 176px 0;
}

.revuekitz-cubic-bezier-value {
  font-family: monospace;
  color: #666;
}

.revuekitz-cubic-bezier-notes {
  margin: 12px 0 0;
  padding-left: 1.2em;
  font-size: 0.85em;
  color: #666;
}

.revuekitz-cubic-bezier-graph {
  display: block;
  width: 220px;
  max-width: 100%;
  margin: 16px auto;
  /* 制御点が枠の外に出ても見えるようにする */
  overflow: visible;
}

/* viewBox で拡大しても線の太さが変わらないようにする */
.revuekitz-cubic-bezier-graph rect,
.revuekitz-cubic-bezier-graph line,
.revuekitz-cubic-bezier-graph path {
  vector-effect: non-scaling-stroke;
  fill: none;
}

.revuekitz-cubic-bezier-frame {
  stroke: #aaa;
  stroke-dasharray: 4 4;
}

.revuekitz-cubic-bezier-axis {
  stroke: #333;
  stroke-width: 1.5;
}

.revuekitz-cubic-bezier-handle {
  stroke: #999;
}

.revuekitz-cubic-bezier-curve {
  stroke: #ff6fa8;
  stroke-width: 3;
}

.revuekitz-cubic-bezier-end {
  fill: #333;
}

.revuekitz-cubic-bezier-point {
  fill: #fff;
  stroke: #333;
  stroke-width: 1;
}

.revuekitz-cubic-bezier-graph text {
  font-size: 7px;
  fill: #666;
}

.revuekitz-cubic-bezier-explain {
  margin-top: 12px;
  font-size: 0.9em;
  line-height: 1.7;
}

.revuekitz-cubic-bezier-explain summary {
  cursor: pointer;
  font-weight: bold;
}
</style>
