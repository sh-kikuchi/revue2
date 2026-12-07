# PWA 化手順

Nuxt 4 + Vite+ + yarn 4 + Netlify (SSG / `nuxt generate`) のこのリポジトリを、[`@vite-pwa/nuxt`](https://vite-pwa-org.netlify.app/frameworks/nuxt) で PWA にした手順。

- ホーム画面にインストールできる (名前 `Re:Vue`、テーマ色 `rgb(183, 204, 219)` = `#b7ccdb`)
- JS / CSS / アイコンは初回に事前キャッシュ。ページと画像は**開いたものだけ**保存し、オフラインでも表示できる
- 新しい版をデプロイすると、次に開いたときに自動で切り替わる (`registerType: "autoUpdate"`)

---

## 1. モジュールを入れる

```bash
corepack yarn add -D @vite-pwa/nuxt
```

`yarn` (PC に入っている 1.3.2) だと `Unknown token ... in yarn.lock` で失敗する。必ず `corepack yarn`。

Vite+ 版の Vite (`@voidzero-dev/vite-plus-core`) でもそのまま動いた。

---

## 2. アイコンを用意する

`public/` に置く。元画像はロゴの PNG (500×500、背景透明)。

| ファイル                    | サイズ  | 用途                                       |
| --------------------------- | ------- | ------------------------------------------ |
| `pwa-192x192.png`           | 192×192 | ホーム画面 / ランチャー                    |
| `pwa-512x512.png`           | 512×512 | インストール時・スプラッシュ (Chrome 必須) |
| `maskable-icon-512x512.png` | 512×512 | Android の丸や角丸に切り抜かれるアイコン   |

- **背景は白で塗りつぶす。** 透明のままだと、暗いランチャーで黒いロゴが見えなくなる
- maskable は中心から半径 40% の円 (安全領域) にロゴが収まっていること。今のロゴは約 30% に収まっている
- iOS は manifest のアイコンではなく `apple-touch-icon.png` (180×180、既存) を使う

ImageMagick などが無くても、Windows なら PowerShell の `System.Drawing` で作れる (白で塗ってから `DrawImage` でリサイズ)。

---

## 3. nuxt.config.ts

```ts
modules: ["@pinia/nuxt", "pinia-plugin-persistedstate/nuxt", "@vite-pwa/nuxt"],

app: {
  head: {
    link: [ /* favicon / apple-touch-icon */ ],
    meta: [{ name: "theme-color", content: "#b7ccdb" }],
  },
},

pwa: {
  registerType: "autoUpdate",
  manifest: {
    name: "Re:Vue",
    short_name: "Re:Vue",
    lang: "ja",
    start_url: "/",
    display: "standalone",
    theme_color: "#b7ccdb",
    background_color: "#ffffff",
    icons: [ /* 2. の 3 つ。maskable には purpose: "maskable" */ ],
  },
  generateSW: {
    globPatterns: ["**/*.{js,css,ico,woff,woff2}", "pwa-*.png", "maskable-icon-*.png"],
    navigateFallback: null,
    runtimeCaching: [ /* pages / payloads / images */ ],
  },
  client: { installPrompt: false },
},
```

ポイント:

- **`workbox` ではなく `generateSW`** と書く。`workbox` は非推奨 (ビルド時に DEPRECATION WARNING が出る)
- **`globPatterns` に HTML と画像を入れない。** 既定値 (`**/*.{js,css,html}`) のままだと、SSG で書き出した全ページの HTML を初回に落とす。画像まで入れると約 6.5MB (うち 1.8MB はレッサーパンダの画像 1 枚)。今の設定で約 3.7MB
- **`navigateFallback: null`。** 既定だと、開いたことのないページをオフラインで開いたときにトップページの HTML を返してしまう
- `runtimeCaching` で 3 種類を保存する

| cacheName  | 対象                                | 方式         |
| ---------- | ----------------------------------- | ------------ |
| `pages`    | ページ遷移 (`request.mode === "navigate"`) | NetworkFirst (3 秒でキャッシュに切り替え) |
| `payloads` | Nuxt のページデータ `_payload.json` | NetworkFirst |
| `images`   | 同じオリジンの画像                  | CacheFirst (30 日 / 200 件) |

### ついでに直したところ

トップレベルの `link: [...]` は Nuxt 3/4 では無視される。`app.head.link` に移した。

---

## 4. app.vue

manifest の `<link>` を `<head>` に出すコンポーネントを置く (モジュールが自動で登録する)。

```vue
<template>
  <NuxtPwaManifest />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
```

---

## 5. 古い manifest を消す

`public/favicon/site.webmanifest` はどこからも読み込まれておらず、名前が空・アイコンのパスも間違っていたので削除した。manifest は `nuxt.config.ts` の `pwa.manifest` に一本化。

---

## 6. 動作確認

### 6-1. 書き出しを確認する

```bash
corepack yarn generate
```

ログに次が出ること。

```
Vite PWA v8.0.15
precache  152 entries (3714.13 KiB)
  .output/public/sw.js
```

`.output/public/` に `manifest.webmanifest`・`sw.js`・アイコン 3 つがあること。`index.html` の `<head>` に `<link rel="manifest">` と `<meta name="theme-color">` があること。

### 6-2. ブラウザで確認する (PC / Chrome)

```bash
npx serve .output/public -l 4173
```

**ポートは `npm run dev` (3000) と分ける。** 同じポートだと、ここで登録された Service Worker が dev サーバーの表示までキャッシュしてしまう。

`http://localhost:4173` を Chrome で開き、DevTools の **Application** タブで確認する。

| 見る場所          | OK の状態                                                                 |
| ----------------- | ------------------------------------------------------------------------- |
| Manifest          | 名前 `Re:Vue`、テーマ色、アイコン 3 つが表示され、エラーが無い           |
| Service workers   | `sw.js` が **activated and is running**                                   |
| Cache storage     | `workbox-precache-...` がある。ページや画像を開くと `pages` / `images` が増える |

アドレスバー右側に**インストールのアイコン**が出れば、インストールできる状態。押すと別ウィンドウのアプリとして開く。

Lighthouse の「PWA」項目は Lighthouse 12 で廃止されたので、確認には使えない。

### 6-3. オフラインで確認する

1. いくつかページを開いておく
2. DevTools の **Network** タブで `No throttling` → **Offline** に切り替える
3. 開いたページを再読み込み → 表示される
4. 開いていないページへ移動 → 表示されない (想定どおり)

### 6-4. 更新を確認する

1. 何か 1 か所変えて、もう一度 `corepack yarn generate` → `npx serve` を起動し直す
2. ブラウザで再読み込み → 新しい内容になる (`autoUpdate` で古い Service Worker が自動で置き換わる)

### 6-5. 後片付け

DevTools の **Application → Storage → Clear site data** で、Service Worker とキャッシュを消せる。

### 6-6. 本番 (Netlify) で確認する

デプロイ後、HTTPS の本番 URL で確認する。Service Worker は HTTPS か localhost でしか動かない。

- **Android (Chrome)**: メニュー → 「アプリをインストール」/「ホーム画面に追加」。アイコンが丸く切り抜かれても欠けないこと
- **iPhone (Safari)**: 共有ボタン → 「ホーム画面に追加」。アイコンは `apple-touch-icon.png`
- PC の Chrome でも 6-2 と同じ確認ができる

---

## ハマったところ

| 症状                                                    | 対処                                                   |
| ------------------------------------------------------- | ------------------------------------------------------ |
| `yarn add` が `Unknown token ... in yarn.lock`          | `corepack yarn add` を使う                             |
| ビルドで `You are using workbox option, which is now deprecated` | `pwa.workbox` を `pwa.generateSW` に名前を変える  |
| 事前キャッシュが 6.5MB と重い                           | `globPatterns` から画像を外し、`runtimeCaching` で開いたものだけ保存 |
| PowerShell 5.1 でスクリプトが `Unexpected token '}'`     | BOM なし UTF-8 の日本語コメントが原因。コメントを英語にするか BOM 付きで保存 |
| dev サーバーの表示が更新されない                        | 同じポートで Service Worker が登録されている。6-5 の手順で消す |
