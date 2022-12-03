<script setup>
import ItemCardContainer from "@/components/ItemsCardContainer.vue";
import { SHOP_DATA } from "../shop.data";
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
      <h1>Климатици Crystal</h1>
    </div>
    <span class="sub-heading-crystal">Високостенни</span>
    <ItemCardContainer :aircoArray="SHOP_DATA[1].items" />
    <span class="sub-heading-crystal">Конзолни</span>
    <ItemCardContainer :aircoArray="SHOP_DATA[2].items" />
  </section>
</template>

<style lang="scss" scoped>
.hero-text {
  text-align: center;
  width: 100%;

  h1 {
    font-size: 40px;
    font-weight: 800;
    color: rgba(0, 0, 0, 0.4);
  }

  p {
    font-size: 28px;
    font-weight: 400;
    color: rgba(0, 0, 0, 0.4);
  }
}

.sub-heading-crystal {
  text-align: center;
  width: 100%;
  font-size: 28px;
  font-weight: 400;
  color: rgba(0, 0, 0, 0.4);
}
</style>
