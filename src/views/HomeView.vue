<script setup>
import { SHOP_DATA } from "../shop.data";
import ItemCardContainer from "@/components/ItemsCardContainer.vue";

const temp = [];
SHOP_DATA[0].items.map((item) => {
  if (item.id == 1 || item.id == 2 || item.id == 12 || item.id == 13) {
    temp.push(item);
  }
});

SHOP_DATA[1].items.map((item) => {
  if (item.id == 1 || item.id == 2) {
    temp.push(item);
  }
});

SHOP_DATA[3].items.map((item) => {
  if (item.id == 1 || item.id == 2) {
    temp.push(item);
  }
});
</script>

<template>
  <section class="hero">
    <div class="hero-text">
      <h1>Био-Хоум-Инжинеринг ООД</h1>
      <p>Изпълнител на вентилационни, климатични и отоплителни системи</p>
    </div>
  </section>
  <section style="display: flex; justify-content: center; margin-bottom: 80px">
    <ItemCardContainer :aircoArray="temp" />
  </section>
</template>

<style lang="scss" scoped>
.hero {
  background-image: url("../assets/hero-bg.jpg");
  background-attachment: fixed;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  position: relative;
  height: 100vh;
}

.hero-text {
  text-align: center;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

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
</style>
