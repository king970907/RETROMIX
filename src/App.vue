<script setup lang="ts">
import AppHeader from "@/components/AppHeader.vue";
import YouTubeEngine from "@/components/YouTubeEngine.vue";
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <div class="crt-overlay"></div>
    <AppHeader />

    <main class="flex-grow p-6 lg:p-10 max-w-7xl mx-auto w-full">
      <RouterView />
    </main>

    <footer
      class="pixel-font p-6 text-center text-[10px] tracking-widest opacity-30"
    >
      SYSTEM_VERSION: 1.0.5 // BUILD_774
    </footer>

    <!-- 跨路由存活的播放引擎 -->
    <YouTubeEngine />
  </div>
</template>
