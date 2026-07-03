<script setup lang="ts">
const navItems = ["Player", "Rooms", "Info"] as const;
// 路由(Phase 4)導入前,先固定停在 Player
const activeItem = "Player";
</script>

<template>
  <header
    class="px-4 md:px-6 py-4 border-b border-[#30363d] bg-[#0d1117]/80 backdrop-blur-md sticky top-0 z-40"
  >
    <div class="max-w-7xl mx-auto flex justify-between items-center gap-4">
      <h1 class="pixel-font tracking-tighter text-[#58a6ff]">RETROMIX</h1>
      <nav
        class="flex gap-4 md:gap-6 text-xs md:text-sm uppercase tracking-widest font-bold"
      >
        <button
          v-for="item in navItems"
          :key="item"
          class="uppercase tracking-widest transition-colors border-b-2 pb-1"
          :class="[
            item === activeItem
              ? 'text-[#58a6ff] border-[#58a6ff]'
              : 'text-white border-transparent hover:text-[#58a6ff]',
          ]"
          :aria-current="item === activeItem ? 'page' : undefined"
        >
          {{ item }}
        </button>
      </nav>
    </div>
  </header>
</template>
