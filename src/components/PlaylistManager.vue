<template>
  <div class="bg-[#161b22] border-pixel p-6">
    <!-- title -->
    <h3
      class="pixel-font text-xs font-bold uppercase tracking-[0.2em] text-[#58a6ff] mb-6 flex items-center gap-2"
    >
      <span class="w-2 h-2 bg-[#58a6ff]"></span>
      Playlist_
    </h3>

    <!-- 新增播放清單表單 -->
    <form class="mb-6">
      <div
        class="flex bg-[#0d1117] border border-[#30363d] focus-within:border-[#58a6ff] transition-colors p-1"
      >
        <input
          type="text"
          value="{url}"
          placeholder="URL..."
          class="flex-1 bg-transparent p-2 text-sm font-mono text-[#c9d1d9] outline-none"
        />
        <button
          type="submit"
          class="pixel-font bg-[#58a6ff] text-black px-4 font-bold uppercase active:scale-95 transition-transform"
        >
          <IconPlus :size="10"></IconPlus>
        </button>
      </div>
    </form>

    <!-- 播放清單列表 -->
    <div class="space-y-1 max-h-72 overflow-y-auto pr-2">
      <button
        v-for="(item, idx) in playlist"
        :key="item.id"
        class="w-full group flex items-center gap-4 p-3 text-left transition-all border-l-2"
        :class="[
          idx === currentIndex
            ? 'bg-[#58a6ff]/10 border-[#58a6ff]'
            : 'hover:bg-[#30363d]/30 border-transparent',
        ]"
      >
        <span
          class="text-[10px] font-mono text-[#30363d] group-hover:text-[#58a6ff] transition-colors"
          >{{ String(idx + 1).padStart(2, "0") }}</span
        >
        <div class="min-w-0">
          <p
            class="text-xs uppercase font-bold truncate"
            :class="[idx === currentIndex ? 'text-white' : 'text-[#8b949e]']"
          >
            {{ item.title }}
          </p>
          <p class="text-[10px] font-mono text-[#30363d] uppercase">
            {{ item.artist }}
          </p>
        </div>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Track } from "../types/play.type";
import { IconPlus } from "@pixelium/web-vue/icon-hn/es";

const props = defineProps({
  playlist: {
    type: Array as () => Track[],
    required: true,
  },
  currentIndex: {
    type: Number,
    required: true,
  },
});
</script>
