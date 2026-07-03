# 樣式規範

## 分工原則

- **元件內樣式**:以 Tailwind utility class 為主,盡量不寫 `<style scoped>`。
- **全域樣式**:design tokens 與跨元件共用 class 放在 `src/style/_base.scss`。
- Tailwind CSS 4 透過 `@tailwindcss/vite` plugin 載入(進入點 `src/style.css`),
  沒有 `tailwind.config.js`;如需自訂 theme,使用 CSS 的 `@theme` 語法。

## 色彩 Palette(GitHub Dark 系)

| Token | 色碼 | 用途 |
| --- | --- | --- |
| `--bg-color` | `#0d1117` | 頁面背景 |
| `--panel-color` | `#161b22` | 面板 / 卡片背景 |
| `--accent-primary` | `#58a6ff` | 主強調色(藍) |
| `--accent-secondary` | `#f85149` | 次強調色(紅,如 PLAY 鍵) |
| `--pixel-line` | `#30363d` | 邊線 / 分隔 / 弱化文字 |
| —— | `#c9d1d9` | 主要文字 |
| —— | `#8b949e` | 次要文字 |

- **不要引入 palette 以外的新顏色**;需要新色時先更新 `_base.scss` 的 tokens 再使用。
- zinc 系(`zinc-700`~`zinc-950`)保留給播放器硬體質感(碟盤、捲盤、機殼)。

## 共用 class(定義於 `_base.scss`)

- `.pixel-font` — 像素字型(Pixelium 提供的 `--px-font`)
- `.border-pixel` — 像素風硬邊框 + 位移陰影(面板標配)
- `.glass-lcd` — LCD 顯示幕玻璃質感
- `.cd-gradient` — CD 碟面 conic-gradient

新的復古質感效果(如 CRT 掃描線)應做成這類共用 class,不要散落在各元件。

## 像素風 / 復古風設計語言

- 邊框用硬直角 + 黑色 2px(`.border-pixel`),避免大圓角與柔和陰影。
- 互動回饋用位移模擬實體按鍵:`active:translate-y-1`。
- 標題與標籤文字:`pixel-font` + `uppercase` + `tracking-widest`。
- 動畫以簡單、機械感為主(`animate-spin-slow`、`animate-pulse`),
  暫停狀態用 `paused` class 停住動畫,而非移除元素。

## RWD

- 斷點:`md`(768px)為手機/桌面分界 —— 桌面顯示 CD Player,手機顯示 Cassette Player。
- 版面容器:`max-w-7xl mx-auto`,大螢幕側欄用 `xl:` 斷點。
