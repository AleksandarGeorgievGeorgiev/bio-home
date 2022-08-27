<script setup>
defineProps({
  cardTitle: {
    type: String,
    required: true,
  },
  cardDesc: {
    type: String,
    required: true,
  },
  cardPrice: {
    type: String,
    required: true,
  },
  imgUrl: {
    type: String,
    required: true,
  },
});
</script>

<template>
  <div class="card">
    <img :src="imgUrl" alt="" />
    <div class="container">
      <div>
        <h4>{{ cardTitle }}</h4>
        <div>{{ cardDesc }}</div>
        <div
          v-if="cardPrice > 0"
          style="
            float: right;
            font-family: 'Anton', sans-serif;
            font-size: 16px;
          "
        >
          Цена: {{ cardPrice }} лв
        </div>
        <div
          v-else
          style="
            float: right;
            font-family: 'Anton', sans-serif;
            font-size: 16px;
          "
        >
          Цена: {{ cardPrice }}
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.card {
  background-color: rgba(255, 255, 255, 0.8) !important;
  /* Add shadows to create the "card" effect */
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.2);
  transition: 0.3s;
  border-radius: 5px;
  width: 100%;
  max-width: 350px;

  img {
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
    width: 100%;
    transform: scale(0.7);
  }
}

/* On mouse-over, add a deeper shadow */
.card:hover {
  box-shadow: 0 8px 8px 0 rgba(0, 0, 0, 0.2);
}

/* Add some padding inside the card container */
.container {
  display: flex;
  flex-direction: row;
  align-items: center;
  align-self: center;
  justify-content: space-between;
  padding: 16px 16px;

  h4 {
    font-size: 18px;
    font-weight: 600;
    color: rgba(0, 0, 0, 0.6);
  }

  p {
    font-size: 14px;
    font-weight: 400;
    color: rgba(0, 0, 0, 0.4);
  }
}
</style>
