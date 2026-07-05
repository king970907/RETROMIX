import { createApp } from "vue";
import { createPinia } from "pinia";
import "@/style.css";
import "./style/main.scss";
import "@pixelium/web-vue/dist/pixelium-vue.css";
import "@pixelium/web-vue/dist/font.css";
import "@pixelium/web-vue/dist/normalize.css";
import Pixelium from "@pixelium/web-vue";
import App from "./App.vue";
import { router } from "./router";

createApp(App).use(Pixelium).use(createPinia()).use(router).mount("#app");
