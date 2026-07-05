import { createRouter, createWebHistory } from "vue-router";
import PlayerView from "@/views/PlayerView.vue";

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "player", component: PlayerView },
    {
      path: "/rooms",
      name: "rooms",
      component: () => import("@/views/RoomsView.vue"),
    },
    {
      path: "/info",
      name: "info",
      component: () => import("@/views/InfoView.vue"),
    },
  ],
});
