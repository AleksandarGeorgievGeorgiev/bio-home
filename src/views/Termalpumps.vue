<script setup>
import ItemCardContainer from "@/components/ItemsCardContainer.vue";
import { TERMAL_PUMPS } from "../shop.data";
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
      <h1>Термопомпи</h1>
    </div>
    <span class="sub-heading-crystal"
      >Atlantic
      <hr
        style="
          width: 10%;
          margin: auto;
          height: 3px;
          border: none;
          border-radius: 16px;
          background-color: rgba(0, 0, 0, 0.3);
        "
    /></span>
    <ItemCardContainer :aircoArray="TERMAL_PUMPS[0].data" />
    <span class="sub-heading-crystal"
      >Williams
      <hr
        style="
          width: 10%;
          margin: auto;
          height: 3px;
          border: none;
          border-radius: 16px;
          background-color: rgba(0, 0, 0, 0.3);
        "
    /></span>

    <ItemCardContainer :aircoArray="TERMAL_PUMPS[1].data" />

    <span class="sub-heading-crystal"
      >Crystal
      <hr
        style="
          width: 10%;
          margin: auto;
          height: 3px;
          border: none;
          border-radius: 16px;
          background-color: rgba(0, 0, 0, 0.3);
        "
    /></span>

    <ItemCardContainer :aircoArray="TERMAL_PUMPS[2].data" />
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
  display: block;
  text-align: center;
  width: 100%;
  font-size: 28px;
  font-weight: 400;
  color: rgba(0, 0, 0, 0.4);
}
</style>
