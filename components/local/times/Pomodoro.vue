<script setup>
import "revuekitz/dist/style.css";
import { BasicButton, NumberField } from "revuekitz";
import { LayoutWrapper } from "revuekitz";
import { GridColumn } from "revuekitz";
import { GridRow } from "revuekitz";

// NumberField は文字列を emit するので、使うときに数値へ変換する
const workMin = ref(25);
const shortRestMin = ref(5);
const longRestMin = ref(10);
const CycleSet = ref(0); // 0 のときは長休憩なし

/** @type {import('vue').Ref<'work' | 'short' | 'long'>} */
const phase = ref("work");
const workCount = ref(1); // 何ワーク目か (1 始まり)
const timerOn = ref(false);
/** 一時停止中のフェーズの残り時間。null はフェーズ開始前 (設定値をそのまま使う) */
const pausedRemainingMs = ref(null);
const remainingMs = ref(0);
let endAt = 0;
let timerId = null;

const toMinutes = (value, fallback) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallback;
};

const phaseDurationMs = (p) => {
  if (p === "work") return toMinutes(workMin.value, 25) * 60000;
  if (p === "short") return toMinutes(shortRestMin.value, 5) * 60000;
  return toMinutes(longRestMin.value, 10) * 60000;
};

// 長休憩（分）が 0 のときは長休憩なし (空欄・不正値は初期値扱い)
const hasLongRest = () => {
  const v = longRestMin.value;
  return !(v !== "" && v !== null && Number(v) === 0);
};

const advancePhase = () => {
  if (phase.value === "work") {
    const n = Math.floor(Number(CycleSet.value));
    const isLong = hasLongRest() && n > 0 && workCount.value % n === 0;
    phase.value = isLong ? "long" : "short";
  } else {
    phase.value = "work";
    workCount.value++;
  }
};

// 経過時間は Date.now() 基準で計算する。setInterval だけで数えると、
// バックグラウンドタブでタイマーが間引かれたときに時間が遅れるため
const tick = () => {
  const now = Date.now();
  while (endAt - now <= 0) {
    advancePhase();
    endAt += phaseDurationMs(phase.value);
  }
  remainingMs.value = endAt - now;
};

const start = () => {
  const ms = pausedRemainingMs.value ?? phaseDurationMs(phase.value);
  endAt = Date.now() + ms;
  remainingMs.value = ms;
  pausedRemainingMs.value = null;
  clearInterval(timerId);
  timerId = setInterval(tick, 250);
  timerOn.value = true;
};

const stop = () => {
  clearInterval(timerId);
  timerId = null;
  pausedRemainingMs.value = Math.max(0, endAt - Date.now());
  timerOn.value = false;
};

const reset = () => {
  clearInterval(timerId);
  timerId = null;
  timerOn.value = false;
  pausedRemainingMs.value = null;
  phase.value = "work";
  workCount.value = 1;
};

onBeforeUnmount(() => clearInterval(timerId));

const formatTime = computed(() => {
  const ms = timerOn.value
    ? remainingMs.value
    : pausedRemainingMs.value ?? phaseDurationMs(phase.value);
  const totalSec = Math.ceil(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
});
</script>
<template>
  <LayoutWrapper>
    <div class="text-center work-count">{{ workCount }}ワーク目</div>
    <div id="timer">
      <GridRow>
        <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
          <div class="text-center time my-3">
            {{ formatTime }}
          </div>
        </GridColumn>
        <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
          <div class="text-center status my-2">
            <div v-if="phase === 'short'">小休憩中</div>
            <div v-else-if="phase === 'long'">長休憩中</div>
            <div v-else>作業中</div>
          </div>
        </GridColumn>
      </GridRow>
    </div>
    <div class="text-center my-3" style="display: flex; justify-content: center">
      <BasicButton
        type="button"
        effect="btnPush"
        color="btnBlueGreen"
        :style="{ margin: '10px', color: 'white', backgroundColor: 'blue' }"
        v-if="!timerOn"
        v-on:click="start"
      >
        Start
      </BasicButton>
      <BasicButton type="button" :style="{ margin: '10px' }" v-if="timerOn" v-on:click="stop">
        Stop
      </BasicButton>
      <BasicButton
        type="button"
        :style="{ margin: '10px' }"
        v-if="!timerOn && (pausedRemainingMs !== null || phase !== 'work' || workCount > 1)"
        v-on:click="reset"
      >
        Reset
      </BasicButton>
    </div>
    <div class="settings">
      <label for="pomodoro-work-min">ワークタイム（分）</label>
      <NumberField id="pomodoro-work-min" v-model="workMin" :min="1" />
      <label for="pomodoro-short-rest-min">小休憩（分）</label>
      <NumberField id="pomodoro-short-rest-min" v-model="shortRestMin" :min="1" />
      <label for="pomodoro-long-rest-min">長休憩（分）</label>
      <NumberField id="pomodoro-long-rest-min" v-model="longRestMin" :min="0" />
      <label for="pomodoro-cycle-set">長休憩までのワーク回数</label>
      <NumberField id="pomodoro-cycle-set" v-model="CycleSet" :min="0" />
    </div>
  </LayoutWrapper>
</template>
<style scoped>
.work-count {
  padding-top: 5px;
  font-size: 25px;
}
#timer {
  display: flex;
  align-items: center;
  justify-content: center;
}

.time {
  font-size: 100px;
}
.status {
  font-size: 50px;
}
.settings {
  display: grid;
  grid-template-columns: max-content 8em;
  align-items: center;
  column-gap: 16px;
  row-gap: 10px;
  width: fit-content;
  margin: 0 auto;
  padding: 10px 0 20px;
}
.settings > label {
  text-align: right;
}
.settings :deep(input) {
  width: 100%;
  box-sizing: border-box;
  text-align: right;
}
</style>
