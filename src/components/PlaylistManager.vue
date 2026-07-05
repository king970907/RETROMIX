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
    <form class="mb-6" @submit.prevent="submitUrl">
      <div
        class="flex bg-[#0d1117] border border-[#30363d] focus-within:border-[#58a6ff] transition-colors p-1"
      >
        <input
          v-model="url"
          type="text"
          placeholder="YouTube URL..."
          :disabled="isAdding"
          class="flex-1 bg-transparent p-2 text-sm font-mono text-[#c9d1d9] outline-none disabled:opacity-40"
        />
        <button
          type="submit"
          :disabled="isAdding"
          aria-label="加入播放清單"
          class="pixel-font bg-[#58a6ff] text-black px-4 font-bold uppercase active:scale-95 transition-transform disabled:opacity-40"
        >
          <IconPlus :size="10"></IconPlus>
        </button>
      </div>
      <p
        v-if="addError"
        class="mt-2 text-[10px] font-mono text-[#f85149] uppercase tracking-widest"
      >
        ERR: {{ addError }}
      </p>
    </form>

    <!-- 空清單狀態 -->
    <div
      v-if="playlist.length === 0"
      class="border border-dashed border-[#30363d] p-8 text-center"
    >
      <p class="pixel-font text-xs text-[#30363d] uppercase tracking-widest">
        NO DATA_
      </p>
      <p class="mt-2 text-[10px] font-mono text-[#30363d]">
        貼上 URL 新增第一首歌
      </p>
    </div>

    <!-- 播放清單列表 -->
    <div v-else class="space-y-1 max-h-72 overflow-y-auto pr-2">
      <button
        v-for="(item, idx) in playlist"
        :key="item.id"
        class="w-full group flex items-center gap-4 p-3 text-left transition-all border-l-2"
        :class="[
          idx === currentIndex
            ? 'bg-[#58a6ff]/10 border-[#58a6ff]'
            : 'hover:bg-[#30363d]/30 border-transparent',
        ]"
        @click="emit('select', idx)"
      >
        <!-- 播放中顯示迷你 EQ,其餘顯示編號 -->
        <span
          v-if="idx === currentIndex"
          class="flex items-end gap-[2px] h-3 w-4 shrink-0"
        >
          <span
            v-for="i in 3"
            :key="i"
            class="w-[3px] h-full bg-[#58a6ff]"
            :class="[
              isPlaying ? 'eq-bar' : 'scale-y-[0.3] origin-bottom opacity-60',
            ]"
            :style="
              isPlaying
                ? {
                    animationDelay: `${i * 0.15}s`,
                    animationDuration: `${0.5 + i * 0.2}s`,
                  }
                : undefined
            "
          ></span>
        </span>
        <span
          v-else
          class="text-[10px] font-mono text-[#30363d] group-hover:text-[#58a6ff] transition-colors w-4 shrink-0"
          >{{ String(idx + 1).padStart(2, "0") }}</span
        >
        <div class="min-w-0 flex-1">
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
        <!-- 刪除鈕 -->
        <span
          class="pixel-font text-[10px] text-[#f85149] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 p-1"
          role="button"
          aria-label="移除曲目"
          @click.stop="emit('remove', item.id)"
          >✕</span
        >
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import type { Track } from "@/types/play.type";
import { IconPlus } from "@pixelium/web-vue/icon-hn/es";

defineProps<{
  playlist: Track[];
  currentIndex: number;
  isPlaying: boolean;
  addError?: string | null;
  isAdding?: boolean;
}>();

const emit = defineEmits<{
  add: [url: string];
  select: [index: number];
  remove: [id: string];
}>();

const url = ref("");

function submitUrl() {
  const value = url.value.trim();
  if (!value) return;
  emit("add", value);
  url.value = "";
}
</script>
