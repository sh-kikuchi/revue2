<script setup>
import { computed } from "vue";
import "revuekitz/dist/style.css";
import { ImgIcon } from "revuekitz";
import { GridColumn } from "revuekitz";
import { GridRow } from "revuekitz";
import applogo from "@/assets/images/logo/app_logo.png";
import About from "@/assets/json/about/about.json";

// 本文の【1】【2】… を区切りにして箇条書きにする（区切りがなければ1つのまま）
const points = computed(() =>
  About.text
    .split(/【\d+】/)
    .map((text) => text.trim())
    .filter(Boolean),
);
</script>
<template>
  <section id="about">
    <!-- 見出しのスタイルは pages/about.vue の .about-heading -->
    <header class="about-heading" data-reveal>
      <span class="about-heading-number">01</span>
      <h2 class="about-heading-title">What's Re:Vue?</h2>
      <p class="about-heading-sub">Re:Vue とは</p>
    </header>
    <div class="about-inner">
      <GridRow>
        <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
          <div class="about-logo" data-reveal>
            <ImgIcon :path="applogo" size="220" />
          </div>
        </GridColumn>
        <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
          <div class="about-body" data-reveal>
            <h3 class="about-title">{{ About.title }}</h3>
            <ol class="about-points">
              <li v-for="(point, index) in points" :key="index" class="about-point">
                <span class="about-point-number">{{ String(index + 1).padStart(2, "0") }}</span>
                <p class="about-point-text">{{ point }}</p>
              </li>
            </ol>
          </div>
        </GridColumn>
      </GridRow>
    </div>
  </section>
</template>
<style scoped>
#about {
  --about-accent: rgb(70, 138, 137);
  background-color: rgba(131, 186, 185, 0.2);
}

.about-inner {
  max-width: 960px;
  margin: 0 auto;
}

/* ロゴの列と本文の列の高さがそろうよう、縦方向の中央で並べる（GridRow は CSS Grid） */
.about-inner :deep(.revuekitz-grid) {
  align-items: center;
}

/* ロゴは白い円の上に載せて浮かせる。
   ImgIcon は画像に width/height をインラインで付けるので、画像自体の大きさには触らない */
.about-logo {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 280px;
  height: 280px;
  margin: 0 auto;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.85);
  box-shadow: 0 18px 40px rgba(40, 90, 89, 0.18);
}

.about-logo :deep(.revuekitz-img-icon) {
  display: block;
  line-height: 0;
}

.about-body {
  padding: 0 8px;
}

.about-title {
  margin: 0 0 20px;
  font-size: 26px;
  letter-spacing: 0.04em;
}

.about-points {
  margin: 0;
  padding: 0;
  list-style: none;
}

.about-point {
  display: flex;
  gap: 16px;
  padding: 16px 0;
  border-top: 1px solid rgba(70, 138, 137, 0.25);
}

.about-point:last-child {
  border-bottom: 1px solid rgba(70, 138, 137, 0.25);
}

.about-point-number {
  flex-shrink: 0;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.5;
  color: var(--about-accent);
}

.about-point-text {
  margin: 0;
  font-size: 14px;
  line-height: 1.9;
}

@media screen and (max-width: 768px) {
  .about-logo {
    margin-bottom: 32px;
  }
}
</style>
