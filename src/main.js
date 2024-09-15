import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { createPinia } from "pinia";
import "./assets/main.css";
import "../node_modules/flowbite-vue/dist/index.css";
import { initFlowbite } from "flowbite";

const app = createApp(App);
const pinia = createPinia();

document.addEventListener("DOMContentLoaded", () => {
  initFlowbite();
});

app.use(router);
app.use(pinia);

app.mount("#app");
