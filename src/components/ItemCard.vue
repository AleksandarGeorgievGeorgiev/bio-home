<script setup>
import { Modal } from "flowbite";
import { onMounted } from "vue";
import { useStrapiStore } from "../store/strapi";

const strapiStore = useStrapiStore();

const props = defineProps({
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
  product: {
    type: Object,
    required: true,
  },
});

let modalInstance;

const openProducDetailsModal = () => {
  modalInstance.show();
  strapiStore.selectedProduct = props.product;
};

onMounted(() => {
  const myModal = document.getElementById("product-details-modal");
  modalInstance = new Modal(myModal);
});
</script>

<template>
  <div class="card">
    <img :src="imgUrl" style="width: 245px; height: 245px" alt="" />
    <div class="container">
      <div>
        <h4>{{ cardTitle }}</h4>
        <p v-html="cardDesc"></p>
        <div class="flex justify-between items-center mt-2">
          <div v-if="cardPrice > 0" style="float: right; font-size: 16px">
            {{ cardPrice }} лв
          </div>
          <div v-else style="float: right; font-size: 16px">
            {{ cardPrice }}
          </div>

          <button
            class="text-white bg-teal-300 focus:outline-none rounded-lg px-5 py-2.5 text-center"
            data-modal-toggle="product-details-modal"
            type="button"
            @click="openProducDetailsModal"
            style="background-color: #7899a0"
          >
            Повече
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.8) !important;
  /* Add shadows to create the "card" effect */
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.2);
  transition: 0.3s;
  border-radius: 5px;
  width: 100%;
  max-width: 350px;

  img {
    transition: 0.3s;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
    width: 100%;
    transform: scale(0.7);
  }
}

/* On mouse-over, add a deeper shadow */
.card:hover {
  box-shadow: 0 8px 8px 0 rgba(0, 0, 0, 0.2);

  img {
    transform: rotate(3deg);
  }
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
