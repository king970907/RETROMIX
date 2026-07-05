<template>
  <div class="relative bg-[#161b22] border-pixel p-4 space-y-4 pb-0">
    <!-- 卡帶標籤(手寫貼紙感) -->
    <div class="bg-[#c9d1d9] rounded p-3 space-y-1 shadow-inner">
      <div class="flex items-center justify-between gap-3">
        <span
          class="pixel-font text-xs text-black font-bold uppercase truncate"
        >
          {{ track?.title ?? "NO TAPE" }}
        </span>
        <span
          class="text-[9px] font-mono text-zinc-600 uppercase tracking-widest font-bold shrink-0"
          >Side A</span
        >
      </div>
      <div class="w-full h-px bg-zinc-400" />
      <p class="text-[10px] font-mono text-zinc-700 uppercase truncate">
        {{ track?.artist ?? "----" }}
      </p>
    </div>

    <!-- Viewing Window -->
    <div
      class="flex-1 bg-zinc-950 rounded-lg border-2 border-zinc-800 flex items-center justify-around p-4 relative overflow-hidden"
    >
      <!-- Reel 1(供帶盤:磁帶隨播放減少) -->
      <div
        ref="reelLeft"
        class="relative w-16 h-16 rounded-full border-4 border-zinc-700 bg-zinc-800 flex items-center justify-center animate-spin-slow"
      >
        <div
          class="absolute rounded-full bg-zinc-950/80 transition-all duration-500"
          :style="{ width: `${supplySize}%`, height: `${supplySize}%` }"
        />
        <div class="w-1 h-8 bg-zinc-600 absolute" />
        <div class="w-8 h-1 bg-zinc-600 absolute" />
        <div class="w-4 h-4 bg-zinc-900 rounded-full border border-zinc-600" />
      </div>

      <!-- The "Tape" Texture (moving pattern) -->
      <div
        class="absolute inset-x-0 bottom-4 h-4 flex gap-1 opacity-20 pointer-events-none"
      >
        <div
          v-for="i in 20"
          :key="i"
          :class="['h-full w-2 bg-zinc-400', { 'animate-pulse': isPlaying }]"
          :style="{ animationDelay: `${i * 0.1}s` }"
        />
      </div>

      <!-- Reel 2(收帶盤:磁帶隨播放增加) -->
      <div
        ref="reelRight"
        class="relative w-16 h-16 rounded-full border-4 border-zinc-700 bg-zinc-800 flex items-center justify-center animate-spin-slow"
      >
        <div
          class="absolute rounded-full bg-zinc-950/80 transition-all duration-500"
          :style="{ width: `${takeupSize}%`, height: `${takeupSize}%` }"
        />
        <div class="w-1 h-8 bg-zinc-600 absolute" />
        <div class="w-8 h-1 bg-zinc-600 absolute" />
        <div class="w-4 h-4 bg-zinc-900 rounded-full border border-zinc-600" />
      </div>
    </div>

    <!-- Decorative Screws -->
    <div
      class="absolute top-2 left-2 w-2 h-2 rounded-full bg-zinc-700 shadow-inner"
    />
    <div
      class="absolute top-2 right-2 w-2 h-2 rounded-full bg-zinc-700 shadow-inner"
    />
    <div
      class="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-zinc-700 shadow-inner"
    />
    <div
      class="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-zinc-700 shadow-inner"
    />

    <!-- Bottom Teeth -->
    <div class="flex justify-center gap-10 mt-2">
      <div class="w-6 h-6 bg-zinc-800 rounded-full border border-zinc-700" />
      <div class="w-6 h-6 bg-zinc-800 rounded-full border border-zinc-700" />
    </div>

    <!-- Tape Counter / 播放進度 -->
    <div class="flex items-center gap-3 px-1">
      <span class="text-[9px] font-mono text-zinc-500 shrink-0">
        {{ formatTime(currentTime) }}
      </span>
      <SeekBar
        :current-time="currentTime"
        :duration="duration"
        @seek="emit('seek', $event)"
      />
      <span class="text-[9px] font-mono text-zinc-500 shrink-0">
        {{ formatTime(duration) }}
      </span>
    </div>

    <div class="grid grid-cols-4 gap-2">
      <!-- REWIND Button -->
      <button
        class="group relative flex flex-col items-center active:translate-y-1 transition-all"
        aria-label="上一首"
        @click="emit('prev')"
      >
        <div
          class="w-full h-10 bg-[#30363d] border-black border-x-2 rounded-t-sm flex items-center justify-center group-active:border-b-0 group-active:h-9"
        >
          <span class="pixel-font text-[12px] text-white">
            <IconPrev />
          </span>
        </div>
      </button>
      <!-- PLAY / STOP Button:播放中保持按下(凹陷)狀態 -->
      <button
        class="col-span-2 group relative flex flex-col items-center transition-all"
        :class="[isPlaying ? 'translate-y-1' : 'active:translate-y-1']"
        :aria-label="isPlaying ? '暫停' : '播放'"
        @click="emit('toggle-play')"
      >
        <div
          class="w-full border-x-2 border-black rounded-t-sm flex items-center justify-center transition-all bg-[#f85149]"
          :class="[
            isPlaying
              ? 'h-9 border-b-0'
              : 'h-10 group-active:border-b-0 group-active:h-9',
          ]"
        >
          <span class="pixel-font text-[12px] text-black font-bold">
            <IconPause v-if="isPlaying" />
            <IconPlaySolid v-else />
          </span>
        </div>
      </button>
      <!-- FAST FORWARD Button -->
      <button
        class="group relative flex flex-col items-center active:translate-y-1 transition-all"
        aria-label="下一首"
        @click="emit('next')"
      >
        <div
          class="w-full h-10 bg-[#30363d] border-black border-x-2 rounded-t-sm flex items-center justify-center group-active:border-b-0 group-active:h-9"
        >
          <span class="pixel-font text-[12px] text-white">
            <IconNext />
          </span>
        </div>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import type { Track } from "@/types/play.type";
import { IconPlaySolid, IconPause } from "@pixelium/web-vue/icon-hn/es";
import { IconPrev, IconNext } from "@pixelium/web-vue/icon-pa/es";
import { useSpinInertia } from "@/composables/useSpinInertia";
import { formatTime } from "@/utils/time";
import SeekBar from "@/components/SeekBar.vue";

const props = defineProps<{
  track: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
}>();

const emit = defineEmits<{
  "toggle-play": [];
  prev: [];
  next: [];
  seek: [seconds: number];
}>();

const progress = computed(() =>
  props.duration > 0 ? Math.min(props.currentTime / props.duration, 1) : 0,
);

// 磁帶餘量:供帶盤(左)100% → 55%,收帶盤(右)55% → 100%
const supplySize = computed(() => 100 - 45 * progress.value);
const takeupSize = computed(() => 55 + 45 * progress.value);

// 轉速差:半徑越小轉越快 —— 供帶盤越播越快,收帶盤越播越慢
const reelRates = computed(() => [
  0.75 + 0.5 * progress.value,
  1.25 - 0.5 * progress.value,
]);

const reelLeft = ref<HTMLElement | null>(null);
const reelRight = ref<HTMLElement | null>(null);
useSpinInertia([reelLeft, reelRight], () => props.isPlaying, {
  rateOf: (index) => reelRates.value[index] ?? 1,
});
</script>
