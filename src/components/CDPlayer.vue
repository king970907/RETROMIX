<template>
  <div
    class="bg-[#161b22] border-pixel p-10 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden"
  >
    <div class="absolute top-0 right-0 w-32 h-1 bg-[#58a6ff]/20"></div>

    <!-- 碟盤 -->
    <div class="relative group">
      <div
        class="w-80 h-80 bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl flex items-center justify-center p-4"
      >
        <!-- The Disc Tray -->
        <div
          class="w-full h-full rounded-full bg-zinc-950 border-4 border-zinc-800 flex items-center justify-center overflow-hidden relative shadow-inner"
        >
          <!-- CD Disc -->
          <div
            ref="discEl"
            class="absolute w-[95%] h-[95%] rounded-full cd-gradient shadow-xl flex items-center justify-center animate-spin-slow"
          >
            <!-- Inner Ring -->
            <div
              class="w-[30%] h-[30%] rounded-full bg-zinc-900 border-4 border-zinc-700 flex items-center justify-center"
            >
              <div
                class="w-4 h-4 rounded-full bg-zinc-950 border border-zinc-800"
              />
            </div>

            <!-- Sub-rings for texture -->
            <div
              class="absolute inset-0 rounded-full border border-zinc-200/5 m-4"
            />
            <div
              class="absolute inset-0 rounded-full border border-zinc-200/5 m-8"
            />
            <div
              class="absolute inset-0 rounded-full border border-zinc-200/5 m-12"
            />

            <!-- Label if available -->
            <div
              v-if="track?.thumbnail"
              class="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none"
            >
              <img
                :src="track.thumbnail"
                alt="cover"
                class="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          <!-- Reading Laser (Stationary Visual) -->
          <div
            class="absolute top-1/2 right-1/2 w-1/2 h-2 bg-zinc-800 origin-right -translate-y-1/2 transform rotate-12 opacity-40 blur-sm"
          />

          <!-- 固定不轉的反光高光 -->
          <div
            class="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none"
          />
        </div>
      </div>
    </div>

    <!-- 顯示頻幕 -->
    <div class="flex-1 space-y-8 w-full">
      <!-- 頻幕顯示 -->
      <div class="glass-lcd p-6 border-l-4 border-[#58a6ff]">
        <h2
          class="pixel-font text-2xl font-bold tracking-tight text-white uppercase mb-1 truncate"
        >
          {{ track?.title ?? "NO DISC" }}
        </h2>
        <p
          class="pixel-font text-sm text-[#58a6ff] font-mono tracking-widest opacity-80 truncate"
        >
          {{ track?.artist ?? "----" }}
        </p>

        <div class="mt-6 flex items-end justify-between">
          <div class="flex items-end gap-3">
            <div class="pixel-font lcd-font text-5xl text-white/90">
              {{ formatTime(currentTime) }}
            </div>
            <div class="pixel-font text-xs text-[#58a6ff]/60 mb-1">
              / {{ formatTime(duration) }}
            </div>
          </div>
          <div class="flex items-end gap-1 mb-2 h-6">
            <div
              v-for="index in 8"
              :key="index"
              class="w-1 h-full bg-[#58a6ff]"
              :class="[
                isPlaying
                  ? 'eq-bar'
                  : 'scale-y-[0.15] origin-bottom opacity-20',
              ]"
              :style="
                isPlaying
                  ? {
                      animationDelay: `${((index * 53) % 40) / 100}s`,
                      animationDuration: `${0.6 + ((index * 37) % 50) / 100}s`,
                    }
                  : undefined
              "
            ></div>
          </div>
        </div>

        <SeekBar
          class="mt-4"
          :current-time="currentTime"
          :duration="duration"
          @seek="emit('seek', $event)"
        />
      </div>
      <!-- 控制器 -->
      <div class="flex items-center gap-6">
        <button
          class="text-[#c9d1d9] hover:text-[#58a6ff] transition-colors p-2"
          aria-label="上一首"
          @click="emit('prev')"
        >
          <IconPrev :size="20"></IconPrev>
        </button>

        <button
          class="w-16 h-16 bg-[#58a6ff] text-black flex items-center justify-center border-2 border-black active:translate-y-1 transition-all"
          :aria-label="isPlaying ? '暫停' : '播放'"
          @click="emit('toggle-play')"
        >
          <IconPlay v-if="!isPlaying" :size="20"></IconPlay>
          <IconPause v-else :size="20"></IconPause>
        </button>

        <button
          class="text-[#c9d1d9] hover:text-[#58a6ff] transition-colors p-2"
          aria-label="下一首"
          @click="emit('next')"
        >
          <IconNext :size="20"></IconNext>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import type { Track } from "@/types/play.type";
import { IconPlay, IconPause } from "@pixelium/web-vue/icon-hn/es";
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

const discEl = ref<HTMLElement | null>(null);
useSpinInertia([discEl], () => props.isPlaying);
</script>
