<script setup>
import ItemCardContainer from "@/components/ItemsCardContainer.vue";
import { onMounted, computed } from "vue";
import { useStrapiStore } from "@/store/strapi";
import ProductDetails from "../components/modals/ProductDetails.vue";

const strapiStore = useStrapiStore();
const content = computed(() => strapiStore.heatingPumpsPageContent);

onMounted(() => {
  strapiStore.getHeatingPumpsPageContent();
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
    <span class="sub-heading-crystal"
      >{{ content?.atlanticPumps?.sectionTitle }}
    </span>
    <ItemCardContainer :aircoArray="content?.atlanticPumps?.pump" />
    <span class="sub-heading-crystal"
      >{{ content?.williamsPumps?.sectionTitle }}
    </span>

    <ItemCardContainer :aircoArray="content?.williamsPumps?.pump" />

    <span class="sub-heading-crystal"
      >{{ content?.crystalPumps?.sectionTitle }}
    </span>

    <ItemCardContainer :aircoArray="content?.crystalPumps?.pump" />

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

.sub-heading-crystal {
  display: block;
  text-align: center;
  width: 100%;
  font-size: 28px;
  font-weight: 400;
  color: #6f6e3a;
  text-decoration: underline;
}
</style>
