<script setup>
import "revuekitz/dist/style.css";
import { ImgIcon, ChipText } from "revuekitz";
import { GridColumn } from "revuekitz";
import { GridRow } from "revuekitz";
import Profile from "@/assets/json/about/profile.json";
import portrait from "@/assets/images/about/portrait.png";
</script>
<template>
  <section id="profile">
    <header class="about-heading" data-reveal>
      <span class="about-heading-number">03</span>
      <h2 class="about-heading-title">Profile</h2>
      <p class="about-heading-sub">プロフィール</p>
    </header>

    <!-- 似顔絵と基本情報 -->
    <div class="profile-id" data-reveal>
      <div class="profile-portrait">
        <ImgIcon :path="portrait" size="128" />
      </div>
      <div class="profile-basic">{{ Profile.basic }}</div>
    </div>

    <div class="profile-inner">
      <GridRow>
        <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
          <article class="profile-card" data-reveal>
            <span class="profile-card-label">Study</span>
            <h3 class="profile-card-title">学んできたこと</h3>
            <p class="profile-text">{{ Profile.study.description }}</p>
            <blockquote class="profile-quote">
              <p>{{ Profile.study.quote }}</p>
              <footer>— {{ Profile.study.quoteAuthor }}</footer>
            </blockquote>
            <p class="profile-text">{{ Profile.study.paperLabel }}</p>
            <a :href="Profile.study.paperUrl" class="profile-paper" target="_blank" rel="noopener">
              <span>{{ Profile.study.paperTitle }}</span>
              <span class="profile-paper-date">{{ Profile.study.paperDate }} ↗</span>
            </a>
          </article>
        </GridColumn>
        <GridColumn :lg_cols="6" :cols="6" :sm_cols="12">
          <article class="profile-card" data-reveal>
            <span class="profile-card-label">Job</span>
            <h3 class="profile-card-title">仕事のこと</h3>
            <p class="profile-text">{{ Profile.job.description }}</p>
            <h4 class="profile-skills-title">Skills</h4>
            <div class="profile-skills">
              <ChipText
                v-for="(skill, index) in Profile.job.skills"
                :key="index"
                :style="'background-color: #fff; font-size: 11px;'"
                :styleReset="false"
                >{{ skill.content }}
              </ChipText>
            </div>
          </article>
        </GridColumn>
      </GridRow>
    </div>
  </section>
</template>
<style scoped>
#profile {
  --about-accent: rgb(190, 98, 78);
  background-color: rgba(221, 136, 116, 0.2);
}

/* ===== 似顔絵と基本情報 ===== */
.profile-id {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  margin-bottom: 40px;
}

.profile-portrait {
  padding: 6px;
  border-radius: 50%;
  background-color: #fff;
  box-shadow:
    0 0 0 3px var(--about-accent),
    0 12px 30px rgba(0, 0, 0, 0.12);
}

.profile-portrait :deep(.revuekitz-img-icon) {
  display: block;
  line-height: 0;
}

.profile-basic {
  padding: 6px 16px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.85);
  font-size: 13px;
  letter-spacing: 0.06em;
}

/* ===== Study / Job のカード ===== */
.profile-inner {
  max-width: 960px;
  margin: 0 auto;
}

.profile-card {
  height: 100%;
  margin: 0 8px 16px;
  padding: 28px 24px;
  box-sizing: border-box;
  border-radius: 14px;
  background-color: rgba(255, 255, 255, 0.92);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
}

.profile-card-label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--about-accent);
}

.profile-card-title {
  margin: 4px 0 14px;
  font-size: 18px;
}

.profile-text {
  margin: 0 0 14px;
  font-size: 13px;
  line-height: 1.9;
}

.profile-quote {
  position: relative;
  margin: 20px 0;
  padding: 16px 18px 14px 44px;
  border-radius: 10px;
  background-color: rgba(221, 136, 116, 0.12);
}

/* 大きな引用符 */
.profile-quote::before {
  content: "“";
  position: absolute;
  top: -6px;
  left: 12px;
  font-family: Georgia, serif;
  font-size: 52px;
  line-height: 1;
  color: var(--about-accent);
}

.profile-quote p {
  margin: 0 0 6px;
  font-family: Georgia, serif;
  font-size: 14px;
  font-style: italic;
  line-height: 1.7;
}

.profile-quote footer {
  font-size: 12px;
  text-align: right;
  color: #666;
}

.profile-paper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 16px;
  border: 1px solid rgba(190, 98, 78, 0.4);
  border-radius: 10px;
  color: inherit;
  font-size: 13px;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.profile-paper:hover,
.profile-paper:focus-visible {
  background-color: rgba(221, 136, 116, 0.12);
}

.profile-paper-date {
  font-size: 12px;
  color: var(--about-accent);
}

.profile-skills-title {
  margin: 20px 0 10px;
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #666;
}

/* スキルは横スクロールではなく折り返して並べる */
.profile-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.profile-skills :deep(.revuekitz-chip) {
  margin: 0;
  border: 1px solid rgba(190, 98, 78, 0.35);
}

@media screen and (max-width: 768px) {
  .profile-card {
    height: auto;
  }
}
</style>
