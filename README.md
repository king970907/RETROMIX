# RETROMIX — Retro Pixel Music Player

> 一個以「像素風(Pixel Art)＋ 復古風(Retro)」為視覺核心的網頁音樂播放器 Side Project。

結合現代 Web 技術與懷舊音樂播放器體驗,讓使用者可以建立、分享播放清單,
並與他人同步聽音樂、聊天互動。

---

## 專案目標

- 打造一個具有強烈風格與記憶點的音樂播放器網站
- 專注於播放體驗、情境感與社交互動
- 作為完整度高、可展示的 Side Project / 作品集專案

---

## 視覺風格

- Pixel Art(像素風)+ Retro / 80s–90s 音樂播放器風格
- **Desktop**:CD Player 介面(旋轉碟盤、LCD 顯示幕)
- **Mobile(RWD)**:卡式錄音帶(Cassette Tape)介面(轉動捲盤、實體按鍵)
- CRT、掃描線、復古按鈕等細節元素

---

## 技術棧

### Frontend(本 repo)

| 類別 | 技術 |
| --- | --- |
| 框架 | Vue 3(Composition API + `<script setup>`)|
| 語言 | TypeScript |
| 建置工具 | Vite 7 |
| 樣式 | Tailwind CSS 4(`@tailwindcss/vite`)+ SCSS(全域 design tokens)|
| UI 元件庫 | [@pixelium/web-vue](https://www.npmjs.com/package/@pixelium/web-vue)(像素風元件與 icon)|
| 狀態管理 | Pinia(setup store)|
| 路由 | Vue Router |
| 測試 | Vitest + @vue/test-utils(jsdom)|
| Lint / Format | ESLint(flat config)+ Prettier |

### Backend(獨立 repo:[RETROMIX-Server](https://github.com/king970907/RETROMIX-Server))

- Go + REST API
- WebSocket(同步播放、聊天室)
- MVP 全 in-memory,不需資料庫;PostgreSQL 延後(見 `docs/phase5-sync-spec.md`)

### External Services

- YouTube IFrame Player API(音樂播放來源)

---

## 開始開發

```bash
npm install        # 安裝依賴
npm run dev        # 啟動開發伺服器(Vite,預設 http://localhost:5173)
npm run build      # 型別檢查(vue-tsc)+ 產出正式版
npm run preview    # 預覽 build 結果
npm run lint       # ESLint 檢查(lint:fix 自動修復)
npm run format     # Prettier 格式化 src/(format:check 僅檢查)
npm run test       # Vitest 跑一次測試(test:watch 監看模式)
```

---

## 專案結構

```
RETROMIX/
├── index.html
├── vite.config.ts          # Vite 設定(@ alias 指向 src/)
├── src/
│   ├── main.ts             # 進入點,註冊 Pixelium plugin 與全域樣式
│   ├── App.vue             # 根元件,目前持有播放狀態(未來移入 Pinia)
│   ├── style.css           # Tailwind CSS 進入點
│   ├── style/
│   │   ├── main.scss       # SCSS 進入點
│   │   └── _base.scss      # 全域 design tokens(CSS variables)與共用 class
│   ├── types/
│   │   └── play.type.ts    # Track 等播放相關型別
│   └── components/
│       ├── Header.vue          # 頂部導覽列(Player / Rooms / Info)
│       ├── CDPlayer.vue        # 桌面版 CD 播放器
│       ├── CassettePlayer.vue  # 手機版卡式錄音帶播放器
│       └── PlaylistManager.vue # 播放清單面板
└── .claude/                # Claude Code 專案設定(rules / skills)
```

---

## Roadmap

- [x] **Phase 1 — 切版**:Header、CD Player、Cassette Player、Playlist 靜態畫面
- [x] **Phase 2 — UI 細節完善**:CRT 掃描線、像素動效、RWD 打磨、視覺一致性(見 `docs/phase2-ui.md`)
- [x] **Phase 3 — 工程品質**:導入 ESLint + Prettier、Vitest 測試環境
- [x] **Phase 4 — 播放核心**:YouTube IFrame API 整合、播放/切歌/進度、播放清單 CRUD、導入 Pinia + Vue Router(見 `docs/phase4-player.md`)
- [ ] **Phase 5 — 社交功能(進行中)**:同步聽歌房間、聊天室(規格見 `docs/phase5-sync-spec.md`,後端在 [RETROMIX-Server](https://github.com/king970907/RETROMIX-Server))

---

## 使用者定位

- 不需登入即可使用(支援匿名)
- 可建立與分享播放清單
- 可與其他人同步聽歌並聊天

---

## 專案原則

1. 前端體驗優先,後端僅負責資料與同步
2. 音樂播放邏輯全部在前端處理
3. MVP 階段不處理版權與音檔儲存問題
4. 後端開發高度依賴 AI,所有功能需先有明確規格(spec-first)

## 明確不做的事情(MVP 階段)

- 不實作 MP3 實際上傳與儲存
- 不實作推薦演算法
- 不做社群追蹤 / 按讚系統
- 不做金流或會員訂閱

---

## 開發文件

- [`CLAUDE.md`](./CLAUDE.md) — AI 協作開發指南(架構、指令、慣例)
- [`.claude/rules/`](./.claude/rules/) — 程式碼慣例(Vue、樣式、工作流程)
