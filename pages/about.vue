<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import "revuekitz/dist/style.css";
import { CardFlame, PageTitle } from "revuekitz";
import { LayoutWrapper } from "revuekitz";
import FirstView from "@/components/local/about/FirstView.vue";
import About from "@/components/local/about/About.vue";
import Contents from "@/components/local/about/Contents.vue";
import MyCareers from "@/components/local/about/MyCareers.vue";
import Profile from "@/components/local/about/Profile.vue";
import Information from "@/components/local/about/Information.vue";

/* ====== スクロールで data-reveal の要素をふわっと表示する ====== */
const root = ref(null);
let observer = null;

onMounted(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!root.value || reduceMotion || !("IntersectionObserver" in window)) return;

  // JS が動いたときだけ隠す（JS なし・SSG の HTML では最初から見えている）
  root.value.classList.add("is-reveal-ready");
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  root.value.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
});

onBeforeUnmount(() => observer?.disconnect());
</script>
<template>
  <LayoutWrapper>
    <section ref="root" class="mx-auto background mt-3 mb-3 about-lp">
      <!-- CardFlame の padding: 10px はクラスでは並び順しだいで打ち消せないので、style で直接 0 にする -->
      <CardFlame width="100%" height="100%" style="padding: 0">
        <FirstView />
        <About />
        <Contents />
        <Profile />
        <MyCareers />
        <Information />
      </CardFlame>
    </section>
  </LayoutWrapper>
</template>
<style scoped>
.background {
  background-image: url("@/assets/images/about/bg.gif");
  background-repeat: repeat;
}
.mt-3 {
  margin-top: 15px;
}
.mb-3 {
  margin-bottom: 15px;
}
</style>
<style>
/* ====== About ページ共通（.about-lp の中だけに効かせる） ====== */

/* RevueComponents.vue のグローバルな section { margin: 20px } が各セクションの間に
   すき間を作っていたので、このページでは打ち消す */
.about-lp section {
  margin: 0;
}

/* FirstView 以外のセクションの上下の余白 */
.about-lp #about,
.about-lp #contents,
.about-lp #profile,
.about-lp #timeLine,
.about-lp #Information {
  padding: 80px 24px;
}

/* ===== 見出し（各セクションの --about-accent で色が変わる） ===== */
.about-lp .about-heading {
  margin: 0 auto 44px;
  text-align: center;
}

.about-lp .about-heading-number {
  display: inline-block;
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3em;
  color: var(--about-accent, #333);
}

.about-lp .about-heading-title {
  position: relative;
  margin: 0;
  padding: 0 0 14px;
  font-size: 30px;
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 1.2;
}

/* タイトル下のアクセントの線 */
.about-lp .about-heading-title::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 40px;
  height: 3px;
  border-radius: 2px;
  background-color: var(--about-accent, #333);
  transform: translateX(-50%);
}

.about-lp .about-heading-sub {
  margin: 12px 0 0;
  font-size: 12px;
  letter-spacing: 0.12em;
  color: #666;
}

/* ===== スクロールで表示 ===== */
.about-lp.is-reveal-ready [data-reveal] {
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.7s ease,
    transform 0.7s ease;
}

.about-lp.is-reveal-ready [data-reveal].is-revealed {
  opacity: 1;
  transform: none;
}

@media screen and (max-width: 768px) {
  .about-lp #about,
  .about-lp #contents,
  .about-lp #profile,
  .about-lp #timeLine,
  .about-lp #Information {
    padding: 56px 16px;
  }
  .about-lp .about-heading {
    margin-bottom: 32px;
  }
  .about-lp .about-heading-title {
    font-size: 24px;
  }
}
</style>
