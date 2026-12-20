<script setup>
import { ref, computed } from "vue";
import { GridRow, GridColumn, RadioField, RangeField } from "revuekitz";
import CodeSwitch from "@/components/local/designs/CodeSwitch.vue";

// 動きの種類。css はコード表示用で、下の <style> の @keyframes と同じ中身にしておく
const motions = {
  fade: {
    text: "フェード",
    css: `@keyframes fade {
  from { opacity: 0; }
  to { opacity: 1; }
}`,
  },
  slide: {
    text: "スライド",
    css: `@keyframes slide {
  from { translate: 0 0; }
  to { translate: 220px 0; }
}`,
  },
  spin: {
    text: "回転",
    css: `@keyframes spin {
  to { rotate: 360deg; }
}`,
  },
  shake: {
    text: "ゆれ",
    css: `@keyframes shake {
  0%, 100% { translate: 0 0; }
  20%, 60% { translate: -8px 0; }
  40%, 80% { translate: 8px 0; }
}`,
  },
  blink: {
    text: "点滅",
    css: `@keyframes blink {
  50% { opacity: 0; }
}`,
  },
};

// RadioField には { text, value } の形で渡すと、表示と値を分けられる
const motionItems = Object.entries(motions).map(([value, m]) => ({ text: m.text, value }));
const countItems = ["1", "3", "infinite"];
const directionItems = ["normal", "alternate"];
const fillModeItems = ["none", "forwards"];

const motion = ref("slide");
const count = ref("1");
const direction = ref("normal");
const fillMode = ref("none");
const duration = ref(1); // 秒

// アニメーション名は :style では渡さない。
// scoped の中の @keyframes は Vue が名前を slide-xxxx のように書き換えるので、
// CSS の中 (クラス) で付けた名前しか一緒に書き換わらないため
const boxStyle = computed(() => ({
  animationDuration: `${duration.value}s`,
  animationIterationCount: count.value,
  animationDirection: direction.value,
  animationFillMode: fillMode.value,
}));

// key を変えると要素が作り直され、アニメーションが最初から再生される
const replayKey = ref(0);
const replay = () => replayKey.value++;

const cssText = computed(
  () => `${motions[motion.value].css}

.box {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  background-color: #4a90d9;
  animation-name: ${motion.value};
  animation-duration: ${duration.value}s;
  animation-iteration-count: ${count.value};
  animation-direction: ${direction.value};
  animation-fill-mode: ${fillMode.value};
}`,
);

// HTML は値で変わらないので普通の文字列でよい
const htmlText = `<div class="box"></div>`;
</script>

<template>
  <GridRow>
    <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
      <h3>@keyframes</h3>
      <p class="revuekitz-keyframes-hint">
        @keyframes で「どこからどこへ動くか」を書き、animation-* で「何秒・何回・どの向きで」を決めます。
      </p>
      <div class="revuekitz-keyframes-stage">
        <div
          :key="replayKey"
          class="revuekitz-keyframes-box"
          :class="`is-${motion}`"
          :style="boxStyle"
        ></div>
      </div>
      <div class="revuekitz-keyframes-actions">
        <button type="button" @click="replay">もう一度再生</button>
      </div>
      <CodeSwitch :css="cssText" :html="htmlText" />
    </GridColumn>
    <GridColumn :lg_cols="6" :cols="6" :sm_cols="12" class="design-controls design-controls--radio">
      <!-- 設定を変えたら最初から再生し直して、違いがすぐわかるようにする -->
      <div class="design-control design-control--top">
        <div>動き</div>
        <RadioField
          name="kf-motion"
          :items="motionItems"
          :modelValue="motion"
          @update:modelValue="(v) => ((motion = v), replay())"
        />
      </div>
      <div class="design-control">
        <label for="kf-duration">時間 {{ duration }}s</label>
        <!-- RangeField は値を文字列で返すので、Number() で数値に直して受け取る -->
        <RangeField
          id="kf-duration"
          min="0.2"
          max="3"
          step="0.1"
          :modelValue="duration"
          @update:modelValue="(v) => (duration = Number(v))"
        />
      </div>
      <div class="design-control design-control--top">
        <div>iteration-count</div>
        <RadioField
          name="kf-count"
          :items="countItems"
          :modelValue="count"
          @update:modelValue="(v) => ((count = v), replay())"
        />
      </div>
      <div class="design-control design-control--top">
        <div>direction</div>
        <RadioField
          name="kf-direction"
          :items="directionItems"
          :modelValue="direction"
          @update:modelValue="(v) => ((direction = v), replay())"
        />
      </div>
      <div class="design-control design-control--top">
        <div>fill-mode</div>
        <RadioField
          name="kf-fill-mode"
          :items="fillModeItems"
          :modelValue="fillMode"
          @update:modelValue="(v) => ((fillMode = v), replay())"
        />
      </div>
      <ul class="revuekitz-keyframes-notes">
        <li>alternate (往復) は、回数が 2 回以上のときに違いが出ます</li>
        <li>
          fill-mode の違いは「スライド」でわかります。none は終わった瞬間に元の位置へ戻り、forwards は最後の位置で止まります
        </li>
      </ul>
    </GridColumn>
  </GridRow>
</template>

<style scoped>
.revuekitz-keyframes-hint {
  font-size: 0.9em;
  color: #666;
}

/* 幅 300px - 余白 16px * 2 - 箱 48px = 220px スライドすると右端で止まる */
.revuekitz-keyframes-stage {
  box-sizing: border-box;
  width: 300px;
  max-width: 100%;
  margin: 16px auto 8px;
  padding: 16px;
  border: 1px dashed #ccc;
  border-radius: 10px;
}

.revuekitz-keyframes-box {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  background-color: #4a90d9;
}

.revuekitz-keyframes-box.is-fade {
  animation-name: fade;
}
.revuekitz-keyframes-box.is-slide {
  animation-name: slide;
}
.revuekitz-keyframes-box.is-spin {
  animation-name: spin;
}
.revuekitz-keyframes-box.is-shake {
  animation-name: shake;
}
.revuekitz-keyframes-box.is-blink {
  animation-name: blink;
}

@keyframes fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slide {
  from { translate: 0 0; }
  to { translate: 220px 0; }
}

@keyframes spin {
  to { rotate: 360deg; }
}

@keyframes shake {
  0%, 100% { translate: 0 0; }
  20%, 60% { translate: -8px 0; }
  40%, 80% { translate: 8px 0; }
}

@keyframes blink {
  50% { opacity: 0; }
}

.revuekitz-keyframes-actions {
  display: flex;
  justify-content: center;
  margin-bottom: 16px;
}

.revuekitz-keyframes-actions button {
  padding: 6px 16px;
  cursor: pointer;
}

.revuekitz-keyframes-notes {
  margin: 12px 0 0;
  padding-left: 1.2em;
  font-size: 0.85em;
  color: #666;
}
</style>
