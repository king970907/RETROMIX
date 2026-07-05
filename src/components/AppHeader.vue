<script setup lang="ts">
import { useRoute } from "vue-router";

const navItems = [
  { label: "Player", to: "/" },
  { label: "Rooms", to: "/rooms" },
  { label: "Info", to: "/info" },
];

const route = useRoute();
</script>

<template>
  <header
    class="px-4 md:px-6 py-4 border-b border-[#30363d] bg-[#0d1117]/80 backdrop-blur-md sticky top-0 z-40"
  >
    <div class="max-w-7xl mx-auto flex justify-between items-center gap-4">
      <RouterLink to="/">
        <h1 class="pixel-font tracking-tighter text-[#58a6ff]">RETROMIX</h1>
      </RouterLink>
      <nav
        class="flex gap-4 md:gap-6 text-xs md:text-sm uppercase tracking-widest font-bold"
      >
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="uppercase tracking-widest transition-colors border-b-2 pb-1"
          :class="[
            route.path === item.to
              ? 'text-[#58a6ff] border-[#58a6ff]'
              : 'text-white border-transparent hover:text-[#58a6ff]',
          ]"
          :aria-current="route.path === item.to ? 'page' : undefined"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
    </div>
  </header>
</template>
