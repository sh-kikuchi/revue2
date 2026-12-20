<script setup>
import { ref, computed } from "vue";
import { GridRow, GridColumn } from "revuekitz";
import CodeSwitch from "@/components/local/designs/CodeSwitch.vue";

/*
  ■ linear() とは
  「時間 (横軸) と進み具合 (縦軸)」の点をいくつか並べ、その間を直線でつないだ動きになる。
  点は「進み具合 時間%」と書く。時間を省くと、前後の点のあいだに等間隔で並ぶ。
  時間を 2 つ書く (例: 0.5 40% 60%) と、40%〜60% のあいだ同じ進み具合のまま止まる。
*/

// 試しやすいように用意した点の組み合わせ。at / at2 は空欄 ("") なら「時間なし」
const presets = [
  {
    name: "最初に一気に",
    points: [
      { value: 0, at: "", at2: "" },
      { value: 0.8, at: 20, at2: "" },
      { value: 1, at: "", at2: "" },
    ],
  },
  {
    name: "途中で一休み",
    points: [
      { value: 0, at: "", at2: "" },
      { value: 0.5, at: 40, at2: 60 },
      { value: 1, at: "", at2: "" },
    ],
  },
  {
    name: "バウンド",
    points: [
      { value: 0, at: "", at2: "" },
      { value: 1, at: 40, at2: "" },
      { value: 0.75, at: 55, at2: "" },
      { value: 1, at: 70, at2: "" },
      { value: 0.92, at: 85, at2: "" },
      { value: 1, at: "", at2: "" },
    ],
  },
  {
    name: "直線",
    points: [
      { value: 0, at: "", at2: "" },
      { value: 1, at: "", at2: "" },
    ],
  },
];

// プリセットをそのまま入れると、表で書き換えたときにプリセット側まで変わるのでコピーする
const copyPoints = (list) => list.map((p) => ({ ...p }));

const points = ref(copyPoints(presets[0].points));
const applyPreset = (preset) => {
  points.value = copyPoints(preset.points);
};

// "" と null / undefined を「値なし」とみなす (0 は値ありとして残す)
const has = (v) => v !== "" && v != null;

const toText = (p) => {
  let s = String(has(p.value) ? p.value : 0);
  if (has(p.at)) s += ` ${p.at}%`;
  if (has(p.at2)) s += ` ${p.at2}%`;
  return s;
};

const easing = computed(() => `linear(${points.value.map(toText).join(", ")})`);

// 点を足す / 消す (最初と最後の点は残す)
const addPoint = (index) => {
  points.value.splice(index + 1, 0, { value: 0.5, at: "", at2: "" });
};
const removePoint = (index) => {
  points.value.splice(index, 1);
};

/*
  グラフ用に、すべての点の時間 (x) を決める。ブラウザと同じ決まりで埋める
    1. 時間を 2 つ書いた点は、同じ進み具合の点 2 つとして扱う
    2. 最初の点の時間がなければ 0%、最後の点の時間がなければ 100%
    3. 前の点より小さい時間は、前の点の時間にそろえる (後ろには戻れない)
    4. 時間がない点は、前後の時間のあいだに等間隔で並べる
*/
const resolved = computed(() => {
  const list = [];
  for (const p of points.value) {
    const y = has(p.value) ? Number(p.value) : 0;
    const ats = [p.at, p.at2].filter(has).map(Number);
    if (ats.length === 0) list.push({ x: null, y });
    for (const x of ats) list.push({ x, y });
  }
  if (list.length === 0) return [];

  if (list[0].x === null) list[0].x = 0;
  const last = list[list.length - 1];
  if (last.x === null) {
    last.x = Math.max(100, ...list.filter((p) => p.x !== null).map((p) => p.x));
  }

  let max = -Infinity;
  for (const p of list) {
    if (p.x === null) continue;
    p.x = Math.max(p.x, max);
    max = p.x;
  }

  for (let i = 0; i < list.length; i++) {
    if (list[i].x !== null) continue;
    let j = i;
    while (list[j].x === null) j++;
    const start = list[i - 1].x;
    const step = (list[j].x - start) / (j - i + 1);
    for (let k = i; k < j; k++) list[k].x = start + step * (k - i + 1);
    i = j;
  }
  return list;
});

// 0〜1 (時間は 0〜100%) を 0〜100 に拡大して描く。SVG は下に行くほど y が大きいので符号を反転する
const graphPoints = computed(() =>
  resolved.value.map((p) => `${p.x} ${-p.y * 100}`).join(" "),
);

const playing = ref(false);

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
  animation-duration: 2s;
  animation-iteration-count: infinite;
  animation-timing-function: ${easing.value};
}`,
);

// HTML は値で変わらないので普通の文字列でよい
const htmlText = `<div class="ball"></div>`;
</script>

<template>
  <GridRow>
    <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
      <h3>linear()</h3>
      <p class="revuekitz-linear-hint">
        右のグラフの点を直線でつないだとおりに進みます。点を増やすと、バウンドのような複雑な動きも作れます。
      </p>
      <div class="revuekitz-linear-rows">
        <!-- 比較用。キーワードの linear (ずっと同じ速さ) -->
        <div class="revuekitz-linear-row">
          <span class="revuekitz-linear-name">linear</span>
          <div class="revuekitz-linear-track">
            <div class="revuekitz-linear-ball is-base" :class="{ 'is-playing': playing }"></div>
          </div>
        </div>
        <div class="revuekitz-linear-row">
          <span class="revuekitz-linear-name">linear(…)</span>
          <div class="revuekitz-linear-track">
            <div class="revuekitz-linear-ball" :class="{ 'is-playing': playing }"></div>
          </div>
        </div>
      </div>
      <div class="revuekitz-linear-actions">
        <!-- マークだけだと読み上げで意味が伝わらないので aria-label を付ける -->
        <button
          type="button"
          class="revuekitz-linear-play"
          :aria-label="playing ? '停止' : '再生'"
          @click="playing = !playing"
        >
          {{ playing ? "■" : "▶" }}
        </button>
      </div>
      <CodeSwitch :css="cssText" :html="htmlText" />
    </GridColumn>

    <GridColumn :lg_cols="6" :cols="6" :sm_cols="12" class="design-controls">
      <div class="revuekitz-linear-presets">
        <button v-for="p in presets" :key="p.name" type="button" @click="applyPreset(p)">
          {{ p.name }}
        </button>
      </div>

      <!-- 表に合わせて変わるグラフ。横 = 時間、縦 = 進み具合 -->
      <svg
        class="revuekitz-linear-graph"
        viewBox="-15 -160 130 230"
        role="img"
        :aria-label="`${easing} のグラフ`"
      >
        <rect x="0" y="-100" width="100" height="100" class="revuekitz-linear-frame" />
        <line x1="0" y1="0" x2="110" y2="0" class="revuekitz-linear-axis" />
        <line x1="0" y1="0" x2="0" y2="-110" class="revuekitz-linear-axis" />
        <polyline :points="graphPoints" class="revuekitz-linear-curve" />
        <circle
          v-for="(p, i) in resolved"
          :key="i"
          :cx="p.x"
          :cy="-p.y * 100"
          r="2.5"
          class="revuekitz-linear-point"
        />
        <text x="-2" y="10">0</text>
        <text x="80" y="10">時間 100%</text>
        <text x="-12" y="-98">1</text>
      </svg>

      <table class="revuekitz-linear-points">
        <thead>
          <tr>
            <th>#</th>
            <th>進み具合</th>
            <th>時間 (%)</th>
            <th>時間2 (%)</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(p, i) in points" :key="i">
            <td>{{ i + 1 }}</td>
            <td>
              <input type="number" v-model.number="p.value" step="0.05" aria-label="進み具合" />
            </td>
            <td>
              <input
                type="number"
                v-model.number="p.at"
                min="0"
                max="100"
                placeholder="省略"
                aria-label="時間"
              />
            </td>
            <td>
              <input
                type="number"
                v-model.number="p.at2"
                min="0"
                max="100"
                placeholder="省略"
                aria-label="時間2"
              />
            </td>
            <td class="revuekitz-linear-row-actions">
              <button
                type="button"
                v-if="i < points.length - 1"
                aria-label="下に点を足す"
                @click="addPoint(i)"
              >
                ＋
              </button>
              <button
                type="button"
                v-if="i !== 0 && i !== points.length - 1"
                aria-label="この点を消す"
                @click="removePoint(i)"
              >
                −
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </GridColumn>
  </GridRow>
</template>

<style scoped>
.revuekitz-linear-hint {
  font-size: 0.9em;
  color: #666;
}

.revuekitz-linear-rows {
  margin: 16px 0 8px;
  /* 狭い画面では横にスクロールさせる (枠の幅を変えると動く距離がずれるため) */
  overflow-x: auto;
}

.revuekitz-linear-row {
  display: grid;
  grid-template-columns: 100px auto;
  align-items: center;
  column-gap: 12px;
}

.revuekitz-linear-name {
  font-family: monospace;
}

/* 左右の線がスタートとゴール。content-box にして、線の内側をちょうど 260px にする */
.revuekitz-linear-track {
  box-sizing: content-box;
  width: 260px;
  height: 44px;
  border-right: 2px solid #ccc;
  border-left: 2px solid #ccc;
  border-bottom: 1px dashed #ccc;
}

.revuekitz-linear-ball {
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
  /* 組み立てた linear(...) を渡す。表を書き換えると自動で反映される */
  animation-timing-function: v-bind(easing);
  animation-duration: 2s;
  animation-iteration-count: infinite;
}

/* 比較用の linear は色を変えて見分けやすくする */
.revuekitz-linear-ball.is-base {
  background-color: #999;
  background-image: none;
  animation-timing-function: linear;
}

/*
  scoped の中の @keyframes は、Vue が名前を move-right-xxxx のように書き換える。
  CSS の中で書いた名前は一緒に書き換わるので、アニメーション名はクラスで付ける
*/
.revuekitz-linear-ball.is-playing {
  animation-name: move-right;
}

/* 線の内側 260px - 丸 30px = 230px 動かすと右端 (ゴールの線) で止まる */
@keyframes move-right {
  from { translate: 0 0; }
  to { translate: 230px 0; }
}

.revuekitz-linear-actions {
  display: flex;
  justify-content: center;
  margin-bottom: 16px;
}

.revuekitz-linear-play {
  width: 44px;
  height: 44px;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}

.revuekitz-linear-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.revuekitz-linear-presets button {
  padding: 4px 12px;
  border: 1px solid #999;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
}

.revuekitz-linear-graph {
  display: block;
  width: 220px;
  max-width: 100%;
  margin: 16px auto;
  /* バウンドで 1 を超えても見えるようにする */
  overflow: visible;
}

/* viewBox で拡大しても線の太さが変わらないようにする */
.revuekitz-linear-graph rect,
.revuekitz-linear-graph line,
.revuekitz-linear-graph polyline {
  vector-effect: non-scaling-stroke;
  fill: none;
}

.revuekitz-linear-frame {
  stroke: #aaa;
  stroke-dasharray: 4 4;
}

.revuekitz-linear-axis {
  stroke: #333;
  stroke-width: 1.5;
}

.revuekitz-linear-curve {
  stroke: #ff6fa8;
  stroke-width: 3;
}

.revuekitz-linear-point {
  fill: #fff;
  stroke: #333;
  stroke-width: 1;
}

.revuekitz-linear-graph text {
  font-size: 7px;
  fill: #666;
}

.revuekitz-linear-points {
  border-collapse: collapse;
  font-size: 0.9em;
}

.revuekitz-linear-points th,
.revuekitz-linear-points td {
  padding: 4px;
  text-align: center;
}

.revuekitz-linear-points input {
  box-sizing: border-box;
  width: 72px;
  padding: 4px;
  font: inherit;
}

.revuekitz-linear-row-actions {
  white-space: nowrap;
}

.revuekitz-linear-row-actions button {
  width: 28px;
  height: 28px;
  cursor: pointer;
}
</style>
