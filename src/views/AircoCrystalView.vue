<script setup>
import ItemCardContainer from "@/components/ItemsCardContainer.vue";
import { useStrapiStore } from "@/store/strapi";
import { computed, onMounted } from "vue";
import ProductDetails from "../components/modals/ProductDetails.vue";

const strapiStore = useStrapiStore();

const content = computed(() => strapiStore.crystalAircoContent);

onMounted(() => {
  strapiStore.getCrystalAircoContent();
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
    <span class="sub-heading-crystal">{{ content?.splitSystemTitle }}</span>
    <ItemCardContainer :aircoArray="content?.crystalProduct" />
    <span class="sub-heading-crystal">{{ content?.consoleSystemTitle }}</span>
    <ItemCardContainer :aircoArray="content?.crystalFloorAirco" />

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
}

.sub-heading-crystal {
  text-align: center;
  width: 100%;
  font-size: 28px;
  font-weight: 400;
  color: #6f6e3a;
  text-decoration: underline;
}
</style>
