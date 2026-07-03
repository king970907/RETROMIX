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

- 播放狀態目前集中在 `App.vue`,以 props 下傳;Phase 4 導入 Pinia 前,
  **不要**在子元件各自複製播放狀態,也不要再擴大 `App.vue` 的職責。
- 子元件對狀態的變更透過 emit 事件往上傳,不直接改 props。
