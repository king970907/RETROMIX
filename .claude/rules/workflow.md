# 工作流程

## 開發流程

1. **spec-first**:動手前先確認明確規格;產品層級的不確定(功能行為、視覺方向)先詢問使用者,不要自行假設。
2. **驗證優先**:每次改動後執行 `npm run lint`、`npx vue-tsc -b`、`npm run test` 確認通過;
   UI 改動以 `npm run dev` 在瀏覽器實際確認(桌面與手機兩種版型都要看)。
3. **測試**:核心邏輯(utils、composables、之後的 store)要有對應的 Vitest 測試,
   測試檔與被測程式放在一起,命名 `*.test.ts`;純視覺樣式不強制測試。
4. 遵守 README 的 Roadmap 分階段推進,不要提前導入尚未排程的依賴
   (如 Pinia、Vue Router),除非使用者要求。

## Git

- **不要主動 commit / push**,只在使用者明確要求時執行。
- Commit 訊息格式:`<gitmoji> <type>: <繁中描述>`

  ```
  ✨ feat: 完成基本切版
  🐛 fix: 修正手機版按鈕位移
  💄 style: 調整 LCD 顯示幕質感
  ♻️ refactor: 抽出播放狀態 composable
  📝 docs: 更新 README
  ```

## 範圍界線

- 本 repo 只做前端;後端(Go / WebSocket / PostgreSQL)在獨立 repo,不要在此加後端程式碼。
- MVP 明確不做:MP3 上傳儲存、推薦演算法、社群追蹤/按讚、金流訂閱。
- 播放邏輯全部在前端處理;音源僅來自 YouTube IFrame Player API。
