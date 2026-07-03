---
name: check
description: 驗證 RETROMIX 專案的健康狀態(型別檢查 + build)。在完成一段改動後、或使用者要求「檢查」「驗證」專案時使用。
---

# 專案驗證

依序執行,任何一步失敗就停下回報,不要繼續:

1. **Lint 與格式**

   ```bash
   npm run lint
   npm run format:check
   ```

2. **測試**

   ```bash
   npm run test
   ```

3. **型別檢查 + 正式 build**

   ```bash
   npm run build
   ```

4. **(UI 改動時)實際確認**:啟動 `npm run dev`,在瀏覽器確認:
   - 桌面寬度(≥ 768px):CD Player 版型
   - 手機寬度(< 768px):Cassette Player 版型

回報格式:列出每一步的結果;失敗時附上錯誤輸出原文,並指出對應的檔案與行號。
