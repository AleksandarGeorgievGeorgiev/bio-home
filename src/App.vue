<script setup>
import { RouterView } from "vue-router";
// import HelloWorld from "./components/HelloWorld.vue";
import Navbar from "@/components/NavigationBar.vue";
import FooterElement from "@/components/Footer.vue";
</script>

<template>
  <Navbar />

  <main>
    <RouterView />
  </main>

  <FooterElement />
</template>

<style scoped>
html {
  height: 100vh;
}
</style>
