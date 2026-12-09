// https://v3.nuxtjs.org/api/configuration/nuxt.config
// export default defineNuxtConfig({
// })
export default {
  // 未設定時のフォールバック日付と同じ値を明示し、挙動を変えずに警告だけ消す
  compatibilityDate: "2025-07-15",
  // content/ の Markdown は modules/ox-content.ts (自動登録) で処理する
  modules: ["@pinia/nuxt", "pinia-plugin-persistedstate/nuxt", "@vite-pwa/nuxt"],
  css: ["@/assets/css/global.css", "@/assets/css/ox-content-dracula.css"],
  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: false,
    },
  },
  // Nuxt 3/4 では head 要素は app.head に書く（トップレベルの link は無視される）
  app: {
    head: {
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
        { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
        { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
        // ページタイトル（PageTitle）用のフォント。全ページで使うので head で読み込む
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Rock+Salt&display=swap",
        },
      ],
      meta: [{ name: "theme-color", content: "#b7ccdb" }],
    },
  },
  pwa: {
    // 新しい版をデプロイしたら、次に開いたときに自動で切り替える
    registerType: "autoUpdate",
    manifest: {
      name: "Re:Vue",
      short_name: "Re:Vue",
      lang: "ja",
      start_url: "/",
      display: "standalone",
      theme_color: "#b7ccdb",
      background_color: "#ffffff",
      icons: [
        { src: "/pwa-192x192.png", sizes: "192x192", type: "image/png" },
        { src: "/pwa-512x512.png", sizes: "512x512", type: "image/png" },
        {
          src: "/maskable-icon-512x512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "maskable",
        },
      ],
    },
    generateSW: {
      // JS/CSS とアプリのアイコンだけ事前にキャッシュする。
      // HTML と画像は全ページ分だと重いので、開いたものだけ下の runtimeCaching で保存する
      globPatterns: ["**/*.{js,css,ico,woff,woff2}", "pwa-*.png", "maskable-icon-*.png"],
      // 一度も開いていないページをトップページで代用しない
      navigateFallback: null,
      runtimeCaching: [
        {
          // 開いたページを保存しておき、オフラインのときはそれを出す
          urlPattern: ({ request }) => request.mode === "navigate",
          handler: "NetworkFirst",
          options: {
            cacheName: "pages",
            networkTimeoutSeconds: 3,
            expiration: { maxEntries: 100 },
          },
        },
        {
          // ページ遷移時に読む Nuxt のデータ
          urlPattern: /\/_payload\.json/,
          handler: "NetworkFirst",
          options: {
            cacheName: "payloads",
            networkTimeoutSeconds: 3,
            expiration: { maxEntries: 100 },
          },
        },
        {
          // 画像はファイル名にハッシュが付くので、一度保存したらキャッシュを優先する
          urlPattern: ({ request, sameOrigin }) => sameOrigin && request.destination === "image",
          handler: "CacheFirst",
          options: {
            cacheName: "images",
            expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 30 },
          },
        },
      ],
    },
    client: {
      installPrompt: false,
    },
  },
  vue: {
    config: {
      css: {
        scopeBehaviour: "global",
      },
    },
  },
};
