<script setup>
import { ref, toRefs } from "vue";

import ItemCard from "../components/ItemCard.vue";
import data from "../shop.data.js";

const props = defineProps({
  aircoArray: [],
});

const { aircoArray } = toRefs(props);

console.log("shop data: ", data);
</script>

<template>
  <div class="card-container">
    <ItemCard
      v-for="object in aircoArray"
      :cardTitle="object.name"
      :cardDesc="object.desc"
      :imgUrl="object.imageUrl"
      :cardPrice="object.price"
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
