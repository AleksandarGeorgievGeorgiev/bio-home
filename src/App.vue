<script setup>
import { RouterView } from "vue-router";
// import HelloWorld from "./components/HelloWorld.vue";
import Navbar from "@/components/NavigationBar.vue";
import FooterElement from "@/components/Footer.vue";
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <Navbar />

    <main class="flex-grow">
      <RouterView />
    </main>

    <FooterElement />
  </div>
</template>

<style scoped>
html,
body {
  height: 100vh;
}
</style>
