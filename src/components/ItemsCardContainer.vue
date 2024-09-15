<script setup>
import { computed, onMounted } from "vue";

import ItemCard from "../components/ItemCard.vue";
import { initFlowbite } from "flowbite";

const props = defineProps({
  aircoArray: [],
});

const baseUrl = import.meta.env.VITE_STRAPI_BASE_URL;

const aircoArray = computed(() => props.aircoArray);



onMounted(() => {
  initFlowbite();
});
</script>

<template>
  <div class="card-container">
    <ItemCard
      v-for="object in aircoArray"
      :key="object.id"
      :product="object"
      :cardTitle="object.title"
      :cardDesc="object.description"
      :cardPrice="object.price"
      :imgUrl="`${baseUrl}${object.productImage?.data?.attributes?.url}`"
    />
  </div>
</template>

<style lang="scss" scoped>
.card-container {
  align-self: center;
  width: 80%;
  display: flex;
  flex-flow: row wrap;
  gap: 20px;
  padding: 16px 16px;
  justify-content: center;
}
</style>
