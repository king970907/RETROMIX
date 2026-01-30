# Retro Pixel Music Player

## 專案簡介

這是一個以「像素風（Pixel Art）＋復古風（Retro）」為視覺核心的
**網頁型音樂播放器 Side Project**。

專案以實際可使用為目標，結合現代 Web 技術與懷舊音樂播放器體驗，
讓使用者可以建立、分享播放清單，並與他人同步聽音樂、聊天互動。

---

## 專案目標

- 打造一個具有強烈風格與記憶點的音樂播放器網站
- 專注於播放體驗、情境感與社交互動
- 作為完整度高、可展示的 Side Project / 作品集專案

---

## 技術棧

### Frontend

- Vue 3
- Vite
- Pinia
- Vue Router
- RWD（Desktop / Mobile）

### Backend

- Go
- REST API
- WebSocket（同步播放、聊天室）

### Database

- PostgreSQL

### External Services

- YouTube IFrame Player API（音樂播放來源）

---

## 視覺風格

- Pixel Art（像素風）
- Retro / 80s–90s 音樂播放器風格
- Desktop：CD Player 介面
- Mobile（RWD）：卡式錄音帶（Cassette Tape）介面
- CRT、掃描線、復古按鈕等細節元素

---

## 使用者定位

- 不需登入即可使用（支援匿名）
- 可建立與分享播放清單
- 可與其他人同步聽歌並聊天

---

## 專案原則

1. 前端體驗優先，後端僅負責資料與同步
2. 音樂播放邏輯全部在前端處理
3. MVP 階段不處理版權與音檔儲存問題
4. 後端開發高度依賴 AI，所有功能需先有明確規格

---

## 明確不做的事情（MVP 階段）

- 不實作 MP3 實際上傳與儲存
- 不實作推薦演算法
- 不做社群追蹤 / 按讚系統
- 不做金流或會員訂閱
