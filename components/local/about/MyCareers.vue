<script setup>
import "revuekitz/dist/style.css";
import { DataTable } from "revuekitz";
import MyCarrers from "@/assets/json/about/mycareers.json";
</script>
<template>
  <section id="timeLine">
    <header class="about-heading" data-reveal>
      <span class="about-heading-number">04</span>
      <h2 class="about-heading-title">MyCareers</h2>
      <p class="about-heading-sub">経歴</p>
    </header>
    <div class="timeline-wrap" data-reveal>
      <DataTable
        :headers="['Date', 'Title', 'Content']"
        :items="MyCarrers"
        :searchMode="false"
        :selectable="false"
        steps="5"
      />
    </div>
  </section>
</template>
<style scoped>
#timeLine {
  --about-accent: rgb(128, 116, 84);
  background-color: rgba(201, 194, 176, 0.2);
}

.timeline-wrap {
  max-width: 800px;
  margin: 0 auto;
  padding: 16px 20px 12px;
  border-radius: 14px;
  background-color: rgba(255, 255, 255, 0.92);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
}

/* ===== revuekitz の DataTable を上書き ===== */
.timeline-wrap :deep(table) {
  width: 100%;
}

.timeline-wrap :deep(th) {
  padding: 10px 12px;
  border-bottom: 2px solid var(--about-accent);
  font-size: 12px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  text-align: left;
  color: var(--about-accent);
}

/* revuekitz の .revuekitz-data-table>table td と詳細度が同じだと並び順しだいで負けるので、table を足して強くする */
.timeline-wrap :deep(table td) {
  padding: 14px 12px;
  border-bottom: 1px solid rgba(128, 116, 84, 0.2);
  font-size: 12px;
  line-height: 1.8;
  vertical-align: top;
}

/* 1列目（期間）は折り返さず、少し強調する */
.timeline-wrap :deep(td:first-child) {
  white-space: nowrap;
  font-weight: 700;
  color: var(--about-accent);
}

/* 2列目（案件名）は太字に */
.timeline-wrap :deep(td:nth-child(2)) {
  font-weight: 700;
}

.timeline-wrap :deep(tbody tr) {
  transition: background-color 0.2s ease;
}

.timeline-wrap :deep(tbody tr:hover) {
  background-color: rgba(201, 194, 176, 0.15);
}

.timeline-wrap :deep(.pagination-area) {
  margin-top: 12px;
}

@media screen and (max-width: 768px) {
  .timeline-wrap {
    padding: 12px;
  }
  .timeline-wrap :deep(td:first-child) {
    white-space: normal;
  }
}
</style>
