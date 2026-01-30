<template>
  <div class="bg-[#161b22] border-pixel p-4 space-y-4 pb-0">
    <!-- Top Label Area -->
    <div
      class="h-10 bg-zinc-800 rounded flex items-center px-4 justify-between"
    >
      <div class="w-12 h-1 bg-zinc-700 rounded-full" />
      <span
        class="mono text-[10px] text-zinc-500 uppercase tracking-widest font-bold"
        >Side A</span
      >
      <div class="w-12 h-1 bg-zinc-700 rounded-full" />
    </div>

    <!-- Viewing Window -->
    <div
      class="flex-1 bg-zinc-950 rounded-lg border-2 border-zinc-800 flex items-center justify-around p-4 relative overflow-hidden"
    >
      <!-- Reel 1 -->
      <div
        :class="[
          'w-16 h-16 rounded-full border-4 border-zinc-700 bg-zinc-800',
          'flex items-center justify-center animate-spin-slow',
          { paused: !isPlaying },
        ]"
      >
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

      <!-- Reel 2 -->
      <div
        :class="[
          'w-16 h-16 rounded-full border-4 border-zinc-700 bg-zinc-800',
          'flex items-center justify-center animate-spin-slow',
          { paused: !isPlaying },
        ]"
      >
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

    <div class="grid grid-cols-4 gap-2">
      <!-- REWIND Button -->
      <button
        class="group relative flex flex-col items-center active:translate-y-1 transition-all"
      >
        <div
          class="w-full h-10 bg-[#30363d] border-black border-x-2 rounded-t-sm flex items-center justify-center group-active:border-b-0 group-active:h-9"
        >
          <span class="pixel-font text-[12px] text-white">
            <IconPrev />
          </span>
        </div>
      </button>
      <!-- PLAY / STOP Button -->
      <button
        class="col-span-2 group relative flex flex-col items-center active:translate-y-1 transition-all"
      >
        <div
          :class="[
            'w-full h-10 border-x-2 border-black rounded-t-sm flex items-center justify-center transition-colors group-active:border-b-0 group-active:h-9 bg-[#f85149]',
          ]"
        >
          <span class="pixel-font text-[12px] text-black font-bold">
            <!-- {{ isPlaying ? "STOP" : "PLAY" }} -->
            <IconPause v-if="isPlaying" />
            <IconPlaySolid v-else />
          </span>
        </div>
      </button>
      <!-- FAST FORWARD Button -->
      <button
        class="group relative flex flex-col items-center active:translate-y-1 transition-all"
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
import { IconPlaySolid, IconPause } from "@pixelium/web-vue/icon-hn/es";
import { IconPrev, IconNext } from "@pixelium/web-vue/icon-pa/es";

defineProps({
  isPlaying: {
    type: Boolean,
    required: true,
  },
});
</script>
