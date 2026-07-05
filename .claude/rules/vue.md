# Vue 元件慣例

## SFC 結構

- 一律使用 Composition API + `<script setup lang="ts">`,不使用 Options API。
- 新元件區塊順序:`<script setup>` 在上、`<template>` 在下(既有元件不強制搬動,但同檔內保持一致)。
- 元件檔名用 PascalCase(如 `CDPlayer.vue`),放在 `src/components/`。
- 元件名稱必須是多字(`vue/multi-word-component-names`),通用名稱加 `App` 前綴(如 `AppHeader`)。

## Props 與型別

- 新元件的 props 使用 type-based 宣告:

  ```ts
  const props = defineProps<{
    track: Track | null;
    isPlaying: boolean;
  }>();
  ```

- 共用型別(如 `Track`)放在 `src/types/`,以 `*.type.ts` 命名,不要在元件內重複定義。
- 匯入型別使用 `import type`。

## Template

- 屬性一律用 `class`,**禁止 `className`**(React 習慣,Vue 中不會被解析為 class binding)。
- Props 綁定用 kebab-case(`:is-playing`、`:current-index`),不用 camelCase(ESLint 會警告)。
- 條件顯示桌面/手機版使用 Tailwind 斷點(`hidden md:block` / `block md:hidden`),
  斷點以 `md`(768px)為桌面/手機分界。
- 列表渲染必須提供 `:key`,以資料的 `id` 為優先(不要用 index 當 key,除非列表為純裝飾且不會重排)。

## Icon

- Icon 一律從 `@pixelium/web-vue` 的 subpath 具名匯入:

  ```ts
  import { IconPlay, IconPause } from "@pixelium/web-vue/icon-hn/es";
  import { IconPrev, IconNext } from "@pixelium/web-vue/icon-pa/es";
  ```

- 不要自行引入其他 icon 庫(維持像素風一致性)。

## 狀態管理

- 播放狀態集中在 Pinia store(`src/stores/player.ts`),使用 setup store 寫法。
- **元件保持 presentational**:`src/components/` 只收 props、發 emits,不直接 import store;
  store 的接線在 `src/views/` 層(如 `PlayerView.vue`)。
- emits 用 type-based 宣告(`defineEmits<{ ... }>()`);子元件不直接改 props。
- YouTube 相關邏輯只能出現在 `YouTubeEngine.vue` 與 `src/utils/youtube.ts`,
  其他元件不得直接依賴 YT API。
