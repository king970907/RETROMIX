# CLAUDE.md — RETROMIX 開發指南

RETROMIX 是一個像素風 / 復古風的網頁音樂播放器(Vue 3 + TypeScript + Vite)。
**本 repo 為純前端專案**;Go 後端(REST + WebSocket)將放在獨立 repo,尚未建立。

## 常用指令

```bash
npm run dev        # 啟動 Vite 開發伺服器(http://localhost:5173)
npm run build      # vue-tsc -b 型別檢查 + vite build
npm run preview    # 預覽 build 結果
npx vue-tsc -b     # 只跑型別檢查(不 build)
npm run lint       # ESLint(flat config,eslint.config.js);lint:fix 自動修復
npm run format     # Prettier 格式化 src/;format:check 僅檢查
npm run test       # Vitest 跑一次(jsdom);test:watch 監看模式
npm run test -- src/utils/time.test.ts   # 跑單一測試檔
```

測試檔與被測程式放在一起,命名 `*.test.ts`(如 `src/utils/time.test.ts`)。

## 架構總覽

- **進入點** `src/main.ts`:載入 Tailwind(`src/style.css`)、全域 SCSS(`src/style/main.scss`)、
  `@pixelium/web-vue` 的樣式與 plugin、Pinia 與 Router,再掛載 `App.vue`。
- **狀態**:集中在 Pinia setup store `src/stores/player.ts`
  (playlist、currentIndex、isPlaying、currentTime、duration 與所有播放 actions)。
  playlist 與 currentIndex 會持久化到 localStorage(key `retromix.playlist.v1`)。
- **路由** `src/router/index.ts`:`/`(PlayerView)、`/rooms`、`/info`(佔位頁,Phase 5)。
  views 放 `src/views/`,負責 store ↔ 元件的接線。
- **播放引擎** `src/components/YouTubeEngine.vue`:隱藏元件,掛在 App.vue 跨路由存活;
  單向同步 store 狀態 → YT player,YT 事件回寫 store。**UI 元件不知道 YouTube 存在**,
  換播放來源或做 Phase 5 房間同步只動這一層與 store。
- **型別**:播放相關型別定義在 `src/types/play.type.ts`(如 `Track`);
  YouTube 全域型別在 `src/types/youtube-global.d.ts`(`@types/youtube` 提供 `YT` namespace)。
- **元件**(`src/components/`,presentational,只收 props / 發 emits,不碰 store):
  - `CDPlayer.vue` — 桌面版播放器(`md:` 以上顯示)
  - `CassettePlayer.vue` — 手機版播放器(`md` 以下顯示)
  - `PlaylistManager.vue` — 播放清單面板(新增/選歌/刪除)
  - `AppHeader.vue` — 導覽列(RouterLink)
- **樣式系統**:Tailwind utility 為主;全域 design tokens(CSS variables)與共用 class
  (`.pixel-font`、`.border-pixel`、`.glass-lcd`、`.cd-gradient`)定義在 `src/style/_base.scss`。
- **路徑別名**:`@` → `src/`(見 `vite.config.ts`)。

## 開發慣例(細節見 `.claude/rules/`)

- Vue SFC 使用 `<script setup lang="ts">`;新元件的 props 用 type-based `defineProps<{...}>()`。
- Vue template 中屬性一律用 `class`,**不要用 `className`**(React 習慣,Vue 不會生效)。
- 顏色使用 `_base.scss` 定義的 palette(`#0d1117` / `#161b22` / `#58a6ff` / `#f85149` / `#30363d`),
  不要引入 palette 外的新色。
- Icon 一律從 `@pixelium/web-vue/icon-hn/es` 或 `icon-pa/es` 具名匯入。
- 註解與 UI 文案以繁體中文為主,程式識別字用英文。

## 工作流程約束

- **驗證優先**:改動後至少跑 `npx vue-tsc -b` 確認型別;UI 改動建議以 `npm run dev` 實際確認。
- **不要主動 git commit / push**,除非使用者明確要求。
- Commit 訊息格式:`<gitmoji> <type>: <繁中描述>`,例如 `✨ feat: 完成基本切版`。
- **spec-first**:功能開發前先確認明確規格,不確定的產品決策先詢問使用者。
- MVP 明確不做:MP3 上傳儲存、推薦演算法、社群追蹤/按讚、金流訂閱(見 README)。
