<script setup>
import Information from "@/assets/json/about/information.json";
</script>
<template>
  <section id="Information">
    <header class="about-heading" data-reveal>
      <span class="about-heading-number">05</span>
      <h2 class="about-heading-title">Information</h2>
      <p class="about-heading-sub">サイトについて</p>
    </header>
    <div class="colStyle" data-reveal>
      <div v-for="content in Information" :key="content.title" class="info-item">
        <h4 class="info-title">{{ content.title }}</h4>
        <p class="info-text">{{ content.text }}</p>
      </div>
    </div>
  </section>
</template>
<style scoped>
#Information {
  --about-accent: rgb(90, 90, 90);
  background-color: rgba(110, 110, 110, 0.2);
}

/* 規約類は白い紙のようなボックスにまとめ、長いときはスクロール */
.colStyle {
  max-width: 800px;
  max-height: 450px;
  margin: 0 auto;
  padding: 8px 28px;
  box-sizing: border-box;
  overflow-y: auto;
  word-break: break-all;
  border-radius: 14px;
  background-color: rgba(255, 255, 255, 0.92);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
}

.info-item {
  padding: 20px 0;
}

.info-item + .info-item {
  border-top: 1px solid rgba(0, 0, 0, 0.08);
}

.info-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 8px;
  font-size: 14px;
  letter-spacing: 0.04em;
}

/* 見出しの頭に小さな印 */
.info-title::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--about-accent);
}

.info-text {
  margin: 0;
  font-size: 12px;
  line-height: 1.9;
  color: #444;
}

@media screen and (max-width: 768px) {
  .colStyle {
    padding: 4px 18px;
  }
}
</style>
