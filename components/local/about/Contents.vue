<script setup>
import "revuekitz/dist/style.css";
import { GridColumn } from "revuekitz";
import { GridRow } from "revuekitz";
import { AccordionMenu } from "revuekitz";
import Contents from "@/assets/json/about/contents.json";
</script>
<template>
  <section id="contents">
    <header class="about-heading" data-reveal>
      <span class="about-heading-number">02</span>
      <h2 class="about-heading-title">{{ Contents.sectionTitle }}</h2>
      <p class="about-heading-sub">コンテンツ</p>
    </header>

    <!-- メインディッシュ: カード（左） + 吹き出し（右） -->
    <div class="contents-inner">
      <GridRow>
        <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
          <ul class="contents-cards">
            <li v-for="(item, index) in Contents.lists" :key="item.title" data-reveal>
              <NuxtLink :to="item.to" class="contents-card">
                <span class="contents-card-number">{{ String(index + 1).padStart(2, "0") }}</span>
                <div class="contents-card-body">
                  <h3 class="contents-card-title">{{ item.title }}</h3>
                  <p class="contents-card-text">{{ item.items.join("") }}</p>
                </div>
                <span class="contents-card-more" aria-hidden="true">→</span>
              </NuxtLink>
            </li>
          </ul>
        </GridColumn>
        <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
          <div class="contents-guide" data-reveal>
            <p class="contents-bubble">{{ Contents.mainDescription }}</p>
            <img src="~/assets/images/about/vampire2.png" alt="" class="contents-guide-image" />
          </div>
        </GridColumn>
      </GridRow>
    </div>

    <!-- 作りすぎたコンテンツ: 吹き出し（左） + アコーディオン（右） -->
    <div class="contents-inner contents-inner-sub">
      <GridRow>
        <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
          <div class="contents-guide" data-reveal>
            <p class="contents-bubble">{{ Contents.subDescription }}</p>
            <img src="~/assets/images/about/vampire3.png" alt="" class="contents-guide-image" />
          </div>
        </GridColumn>
        <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
          <div class="contents-accordion" data-reveal>
            <AccordionMenu :lists="Contents.lists2" />
          </div>
        </GridColumn>
      </GridRow>
    </div>
  </section>
</template>
<style scoped>
#contents {
  --about-accent: rgb(190, 140, 52);
  background-color: rgba(252, 242, 221, 0.2);
}

.contents-inner {
  max-width: 960px;
  margin: 0 auto;
}

.contents-inner-sub {
  margin-top: 48px;
}

/* ===== メインディッシュのカード ===== */
.contents-cards {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0;
  padding: 0 8px;
  list-style: none;
}

/* カード全体をリンクにする */
.contents-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 20px;
  border-radius: 12px;
  border-left: 4px solid var(--about-accent);
  background-color: rgba(255, 255, 255, 0.92);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
  color: inherit;
  text-decoration: none;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.contents-card:hover,
.contents-card:focus-visible {
  transform: translateY(-3px);
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.12);
}

.contents-card-number {
  flex-shrink: 0;
  font-size: 22px;
  font-weight: 700;
  color: var(--about-accent);
}

.contents-card-body {
  flex: 1;
  min-width: 0;
}

.contents-card-title {
  margin: 0 0 4px;
  font-size: 17px;
  letter-spacing: 0.03em;
}

.contents-card-text {
  margin: 0;
  font-size: 12px;
  line-height: 1.8;
  color: #444;
}

.contents-card-more {
  flex-shrink: 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--about-accent);
  transition: transform 0.2s ease;
}

.contents-card:hover .contents-card-more {
  transform: translateX(4px);
}

/* ===== 案内役（吸血鬼）と吹き出し ===== */
.contents-guide {
  max-width: 320px;
  margin: 0 auto;
  text-align: center;
}

.contents-bubble {
  position: relative;
  margin: 0 0 20px;
  padding: 14px 16px;
  border-radius: 12px;
  background-color: #fff;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
  font-size: 13px;
  line-height: 1.8;
  text-align: left;
}

/* 吹き出しのしっぽ */
.contents-bubble::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -10px;
  border-width: 10px 10px 0;
  border-style: solid;
  border-color: #fff transparent transparent;
  transform: translateX(-50%);
}

.contents-guide-image {
  display: block;
  width: 60%;
  margin: 0 auto;
  animation: contents-float 4s ease-in-out infinite;
}

@keyframes contents-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

/* ===== 作りすぎたコンテンツのアコーディオン（revuekitz の AccordionMenu を上書き） ===== */
.contents-accordion {
  padding: 0 8px;
}

.contents-accordion :deep(.revuekitz-accordion-menu) {
  margin-bottom: 10px;
  padding-left: 0;
  border: none;
  border-radius: 10px;
  overflow: hidden;
  background-color: rgba(255, 255, 255, 0.92);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
}

.contents-accordion :deep(.revuekitz-accordion-menu > div) {
  padding: 12px 16px;
  border-left: 4px solid var(--about-accent);
  background-color: transparent;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.contents-accordion :deep(.revuekitz-accordion-menu > div:hover) {
  background-color: rgba(190, 140, 52, 0.08);
}

.contents-accordion :deep(.revuekitz-accordion-menu ul) {
  margin: 0;
  padding: 0 12px 12px;
  border-left: none;
}

.contents-accordion :deep(.revuekitz-accordion-menu ul li) {
  margin: 0;
  padding: 10px 12px;
  border-radius: 6px;
  background-color: rgba(252, 242, 221, 0.6);
  font-size: 12px;
  line-height: 1.8;
}

@media (prefers-reduced-motion: reduce) {
  .contents-guide-image {
    animation: none;
  }
  .contents-card,
  .contents-card-more {
    transition: none;
  }
}

@media screen and (max-width: 768px) {
  .contents-guide {
    margin-top: 24px;
  }
  .contents-guide-image {
    width: 40%;
  }
}
</style>
