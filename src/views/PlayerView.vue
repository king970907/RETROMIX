<script setup lang="ts">
import { storeToRefs } from "pinia";
import { usePlayerStore } from "@/stores/player";
import { useChatStore } from "@/stores/chat";
import CDPlayer from "@/components/CDPlayer.vue";
import CassettePlayer from "@/components/CassettePlayer.vue";
import PlaylistManager from "@/components/PlaylistManager.vue";
import ChatPanel from "@/components/ChatPanel.vue";

const player = usePlayerStore();
const chat = useChatStore();
const {
  playlist,
  currentIndex,
  isPlaying,
  currentTime,
  duration,
  currentTrack,
  addError,
  isAdding,
} = storeToRefs(player);
</script>

<template>
  <div class="flex flex-col xl:flex-row gap-10">
    <div class="flex-grow flex flex-col gap-10">
      <!-- 電腦版 cd player -->
      <div class="hidden md:block">
        <CDPlayer
          :is-playing="isPlaying"
          :track="currentTrack"
          :current-time="currentTime"
          :duration="duration"
          @toggle-play="player.togglePlay"
          @prev="player.prev"
          @next="player.next"
          @seek="player.seek"
        />
      </div>
      <!-- 手機板 錄音帶 -->
      <div class="block md:hidden">
        <CassettePlayer
          :is-playing="isPlaying"
          :track="currentTrack"
          :current-time="currentTime"
          :duration="duration"
          @toggle-play="player.togglePlay"
          @prev="player.prev"
          @next="player.next"
          @seek="player.seek"
        />
      </div>
    </div>

    <div class="xl:w-80 flex flex-col gap-6">
      <PlaylistManager
        :playlist="playlist"
        :current-index="currentIndex"
        :is-playing="isPlaying"
        :add-error="addError"
        :is-adding="isAdding"
        @select="player.select"
        @remove="player.removeTrack"
        @add="player.addFromUrl"
      />

      <ChatPanel :messages="chat.messages" @send="chat.send" />
    </div>
  </div>
</template>
