<script setup lang="ts">
import { ref, computed } from "vue";
import type { Track } from "./types/play.type";
import Header from "./components/Header.vue";
import CDPlayer from "./components/CDPlayer.vue";
import CassettePlayer from "./components/CassettePlayer.vue";
import PlaylistManager from "./components/PlaylistManager.vue";

const INITIAL_PLAYLIST: Track[] = [
  {
    id: "1",
    youtubeId: "5qap5aO4i9A",
    title: "Midnight Chill Beats",
    artist: "RetroSystem",
    thumbnail: "https://picsum.photos/seed/neo1/400/400",
  },
  {
    id: "2",
    youtubeId: "jfKfPfyJRdk",
    title: "Data Stream Lofi",
    artist: "CyberUnit",
    thumbnail: "https://picsum.photos/seed/neo2/400/400",
  },
];
const playlist = ref<Track[]>(INITIAL_PLAYLIST);
const currentIndex = ref(0);
const isPlaying = ref(false);
const isMobile = ref<boolean>(window.innerWidth < 768);

const currentTrack = computed(() =>
  currentIndex.value >= 0 ? playlist.value[currentIndex.value] : null,
);
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Header />

    <main class="flex-grow p-6 lg:p-10 max-w-7xl mx-auto w-full">
      <div class="flex flex-col xl:flex-row gap-10">
        <div class="flex-grow flex flex-col gap-10">
          <!-- 電腦版 cd player -->
          <div className="hidden md:block">
            <CDPlayer :isPlaying="isPlaying" :track="currentTrack" />
          </div>
          <div class="block md:hidden">
            <CassettePlayer :isPlaying="isPlaying" />
          </div>
          <!-- 手機板 錄音帶 -->
          <div className="block md:hidden"></div>
        </div>

        <div class="xl:w-80 flex flex-col gap-6">
          <PlaylistManager
            :playlist="playlist"
            :currentIndex="currentIndex"
          ></PlaylistManager>
        </div>
      </div>
    </main>

    <footer
      class="pixel-font p-6 text-center text-[10px] tracking-widest opacity-30"
    >
      SYSTEM_VERSION: 1.0.5 // BUILD_774
    </footer>
  </div>
</template>

<style scoped></style>
