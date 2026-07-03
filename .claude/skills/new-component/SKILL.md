---
name: new-component
description: 建立一個符合 RETROMIX 像素風慣例的新 Vue 元件。當使用者要求新增元件、新面板、新播放器 UI 區塊時使用。
---

# 建立新元件

依下列步驟建立符合專案慣例的元件:

1. **確認規格**:元件的用途、需要的 props / emits、桌面與手機版的顯示差異。規格不明確時先問使用者(spec-first)。
2. **建立檔案**:`src/components/<PascalCase>.vue`,結構如下:

   ```vue
   <script setup lang="ts">
   import type { Track } from "@/types/play.type";

   const props = defineProps<{
     // type-based props
   }>();

   const emit = defineEmits<{
     // 事件往上傳,不直接改 props
   }>();
   </script>

   <template>
     <div class="bg-[#161b22] border-pixel p-6">
       <!-- Tailwind utility 為主,不寫 <style scoped> -->
     </div>
   </template>
   ```

3. **遵守樣式規範**(見 `.claude/rules/styling.md`):
   - 只用 palette 內顏色;面板用 `.border-pixel`;標題用 `pixel-font uppercase tracking-widest`
   - 屬性用 `class`,禁止 `className`
   - 按鈕互動用 `active:translate-y-1` 模擬實體按鍵
   - Icon 從 `@pixelium/web-vue/icon-hn/es` 或 `icon-pa/es` 匯入
4. **接上父層**:在使用處(目前多為 `App.vue`)匯入並傳入 props;RWD 顯示切換用 `hidden md:block` / `block md:hidden`。
5. **驗證**:執行 `npx vue-tsc -b` 確認型別;用 `npm run dev` 在桌面與手機寬度下確認外觀。
