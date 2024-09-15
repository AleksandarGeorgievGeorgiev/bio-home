<script setup>
import ItemCardContainer from "@/components/ItemsCardContainer.vue";
import { useStrapiStore } from "@/store/strapi";
import { onMounted, computed } from "vue";
import ProductDetails from "../components/modals/ProductDetails.vue";

const strapiStore = useStrapiStore();

const content = computed(() => strapiStore.greeAircoContent);

onMounted(() => {
  console.log("AircoGreeView.vue: onMounted()");

  strapiStore.getGreeAircoContent();
});
</script>

<template>
  <section
    style="
      display: flex;
      flex-direction: column;
      justify-content: center;
      margin-top: 80px;
      margin-bottom: 80px;
    "
  >
    <div class="hero-text">
      <h1>{{ content?.pageTitle }}</h1>
    </div>
    <ItemCardContainer :aircoArray="content?.greeProduct" />

    <ProductDetails />
  </section>
</template>

<style lang="scss" scoped>
.hero-text {
  text-align: center;
  width: 100%;

  h1 {
    font-size: 40px;
    font-weight: 800;
    color: #6f6e3a;
  }

  p {
    font-size: 28px;
    font-weight: 400;
    color: #6f6e3a;
  }
}
</style>
