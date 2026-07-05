# Phase 2 — UI 細節完善規劃

> 目標:在不接播放功能(Phase 4)的前提下,把「像素風 + 復古感」做到位,
> 並讓靜態畫面正確反映 props 資料。完成後桌面 / 手機雙版型都應經得起展示。

## 0. 前置修正(先讓 build 恢復通過)

- [x] `src/App.vue` — 移除未使用的 `isMobile`(版型切換已由 Tailwind `md:` 斷點處理,不需要 JS 判斷)
- [x] `src/App.vue` — `className` 改為 `class`;移除殘留的空 `<div>`
- [x] `index.html` — `lang="en"` → `lang="zh-Hant"`;`<title>retromix</title>` → `RETROMIX`

## 1. 全域氛圍(CRT / Retro Layer)

- [x] **CRT 掃描線 overlay**:在 `_base.scss` 新增 `.crt-overlay` 共用 class
      (`repeating-linear-gradient` 橫紋 + 輕微 flicker 動畫,`pointer-events-none`),
      掛在 `App.vue` 最外層;強度要克制,不能影響文字可讀性
- [x] **像素化 scrollbar**:自訂 `::-webkit-scrollbar` 樣式(方角、`--pixel-line` 色),
      至少套用到 PlaylistManager 的清單捲動區
- [x] **文字選取色**:`::selection` 用 `--accent-primary` 底 + 黑字
- [x] **字型修正**:`_base.scss` 的 body 字型宣告為 `"VT323"` 但 `index.html` 並未載入該字型,
      實際 fallback 到系統 monospace。→ 統一改用 Pixelium 內建的 fusion-pixel(`--px-font`,
      已隨 `font.css` 載入且支援中文),移除 VT323 宣告

## 2. CDPlayer(桌面版)

- [x] **LCD 接資料**:`TITLE` / `source` 目前寫死 → 改顯示 `track.title` / `track.artist`,
      無曲目時顯示 `NO DISC`
- [x] **時間格式**:`00:{ss}` 硬拼 → 抽 `formatTime()` 輸出 `mm:ss`(之後 Phase 4 直接沿用)
- [x] **Visualizer 升級**:8 條 `animate-pulse` → 各條隨機高度 + 錯開延遲的跳動動畫(純 CSS)
- [x] **CD 慣性**:播放/暫停切換時碟盤加減速(`transition` 處理 `animation-play-state` 的生硬感,
      或以 CSS class 過渡),避免瞬間停格
- [x] **碟面質感**:加一層旋轉高光(radial/linear gradient overlay),增強反光感

## 3. CassettePlayer(手機版)

- [x] **卡帶標籤**:目前只有 `Side A`,沒有任何曲目資訊 → 接收 `track` prop,
      在標籤區顯示 title / artist(手寫貼紙感:白底標籤 + pixel-font)
- [x] **按鍵狀態**:`isPlaying` 時 PLAY 鍵保持按下(凹陷)狀態,而非只有 `:active` 瞬間回饋
- [x] **(加分)** 左右捲盤轉速差與磁帶餘量視覺 —— Phase 4 進度資料到位後已補上
      (`useSpinInertia` 的 `rateOf` 選項 + 捲盤內磁帶圓盤隨進度縮放)

## 4. PlaylistManager

- [x] **播放中指示**:目前項目加上迷你 EQ 跳動動畫(取代純色標示),與 `isPlaying` 連動
- [x] **Empty state**:清單為空時顯示像素風 `NO DATA_` 佔位畫面
- [x] **刪除鈕 UI**:hover 項目時右側浮現像素風 `✕`(僅樣式,事件 Phase 4 接)
- [x] 清單捲動區套用像素化 scrollbar(見 §1)

## 5. Header / Footer

- [x] nav 三項(Player / Rooms / Info)由 `div` 改為可聚焦元素(`<a>` 或 `<button>`),
      加上 active 狀態樣式(底線或色塊);實際路由 Phase 4 才接
- [x] 手機窄幅下 nav 間距與字級調整,避免與 logo 擠壓

## 驗收標準

1. `npx vue-tsc -b` 與 `npm run build` 通過
2. 桌面(≥768px)與手機(<768px)雙版型逐一檢查,無跑版
3. 新增的視覺效果全部使用 palette 內顏色與共用 class(見 `.claude/rules/styling.md`)
4. 播放/暫停兩種狀態下,CD、卡帶、visualizer、EQ 動畫行為正確

## 建議執行順序

§0 前置修正 → §1 全域氛圍 → §2 CDPlayer → §3 CassettePlayer → §4 PlaylistManager → §5 Header。
每完成一節跑一次 `/check` 驗證。
