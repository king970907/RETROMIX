# Phase 4 — 播放核心規劃

> 目標:讓播放器真的能播歌。YouTube IFrame API 整合、播放控制、播放清單 CRUD、
> 導入 Pinia + Vue Router。完成後不需後端即可完整使用單機播放功能。

## 架構決策

- **元件維持 presentational**:CDPlayer / CassettePlayer / PlaylistManager 只收 props、發 emits,
  不直接碰 store —— 保持可測試性,Phase 5 房間同步時邏輯只改 store/view 層。
- **store 是唯一狀態來源**:`usePlayerStore`(Pinia setup store)持有 playlist、currentIndex、
  isPlaying、currentTime、duration;App.vue 不再持有狀態。
- **播放引擎與 UI 分離**:`YouTubeEngine.vue` 是一個隱藏元件,掛在 App.vue(跨路由存活),
  單向同步:store 狀態 → 控制 YT player;YT 事件 → 回寫 store。UI 元件完全不知道 YouTube 存在。

## 待辦

### 1. 依賴與路由骨架

- [x] 安裝 `pinia`、`vue-router`、`@types/youtube`
- [x] `src/router/index.ts`:`/`(PlayerView)、`/rooms`(RoomsView 佔位)、`/info`(InfoView 佔位)
- [x] `src/views/`:PlayerView 承接現有 App.vue 主內容;Rooms/Info 為像素風 COMING SOON 佔位頁
- [x] AppHeader 改用 `RouterLink`,active 狀態接真實路由
- [x] App.vue 精簡為:CRT overlay + AppHeader + RouterView + footer + YouTubeEngine

### 2. Player Store(`src/stores/player.ts`)

- [x] state:`playlist`、`currentIndex`、`isPlaying`、`currentTime`、`duration`、`addError`
- [x] getters:`currentTrack`(越界回 null)
- [x] actions:`togglePlay`、`next` / `prev`(循環)、`select(idx)`(選歌即播)、
      `addFromUrl(url)`(解析 + oEmbed 抓標題)、`removeTrack(id)`(修正 currentIndex)
- [x] 單元測試:循環切歌、刪除當前/之前曲目的 index 修正、空清單行為、addFromUrl(mock fetch)

### 3. YouTube 整合

- [x] `src/utils/youtube.ts`:`extractYouTubeId(url)` 支援 `watch?v=`、`youtu.be/`、`shorts/`、
      `embed/`、裸 ID;`fetchTrackInfo(id)` 用 oEmbed(免 API key)抓 title/author,
      縮圖用 `i.ytimg.com/vi/{id}/hqdefault.jpg` + 單元測試
- [x] `YouTubeEngine.vue`:載入 IFrame API(單例 promise)、建立隱藏 player、
      watch store(切歌 loadVideo、播放/暫停)、onStateChange(ENDED → next、回寫播放狀態)、
      播放中每 500ms 回寫 currentTime/duration

### 4. UI 接線

- [x] CDPlayer:props 加 `currentTime`;play/prev/next 按鈕發 `toggle-play` / `prev` / `next`
- [x] CassettePlayer:REWIND/PLAY/FF 按鈕發同組事件
- [x] PlaylistManager:表單 `v-model`(修掉 `value="{url}"` 的字面值 bug)、submit 發 `add`、
      點曲目發 `select`、✕ 發 `remove`;新增 `addError` 顯示
- [x] PlayerView 負責 store ↔ 元件的接線
- [x] 示範清單換成實際可播的曲目(80s 復古選曲)

## 明確不做(此階段)

- 音量控制
- Rooms / 聊天功能(Phase 5,依賴後端)

## 後續追加(Phase 4.5)

- [x] **seek 與進度條**(原列不做,為 Phase 5 同步地基提前補上):
      store `seek(seconds)` action(樂觀更新 + `seekRequest`)、引擎 `seekTo`、
      共用 `SeekBar.vue`(拖曳中不觸發 seek,放開才發;`duration` 未知時停用),
      CD 的 LCD 與卡帶的 Tape Counter 都接上
- [x] **播放清單 localStorage 持久化**(key `retromix.playlist.v1`):
      存 playlist + currentIndex(不存播放進度),載入時驗證欄位、毀損時退回示範清單
- [x] **卡帶捲盤轉速差與磁帶餘量**:供帶盤越播越快/越小,收帶盤相反
- [x] **單曲循環**:清單只剩一首時播完自動從頭重播

## 驗收標準

1. 貼上 YouTube 網址能加入清單(含標題、縮圖),錯誤網址顯示錯誤訊息
2. 播放/暫停/上一首/下一首在 CD 與卡帶介面都可操作,曲目播完自動下一首
3. LCD 顯示真實播放時間;CD/捲盤/EQ 動畫與實際播放狀態連動
4. 三個路由可切換,Header active 狀態正確
5. `lint`、`test`、`build` 全過
