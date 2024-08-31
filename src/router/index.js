import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/gree/klimatici",
      name: "gree",
      component: () => import("../views/AircoGreeView.vue"),
    },
    {
      path: "/crystal/klimatici",
      name: "crystal",
      component: () => import("../views/AircoCrystalView.vue"),
    },
    {
      path: "/williams/klimatici",
      name: "williams",
      component: () => import("../views/AircoWilliams.vue"),
    },
    {
      path: "/termopompi",
      name: "termopompi",
      component: () => import("../views/HeatingPumps.vue"),
    },
    {
      path: "/maintanance",
      name: "maintanance",
      component: () => import("../views/AircoMaintananceView.vue"),
    },
    {
      path: "/about",
      name: "about",
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import("../views/AboutView.vue"),
    },
    {
      path: "/services",
      name: "services",
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import("../views/ServicesView.vue"),
    },
  ],
});

export default router;
