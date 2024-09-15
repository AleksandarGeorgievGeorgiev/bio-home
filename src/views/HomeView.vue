<script setup>
import { onMounted, computed, onUnmounted } from "vue";
import ItemCardContainer from "@/components/ItemsCardContainer.vue";
import { useStrapiStore } from "@/store/strapi";
import { Modal } from "flowbite";
import ProductDetails from "../components/modals/ProductDetails.vue";
import { removeBackdrop } from "../utils/modalHelper";

const strapiStore = useStrapiStore();
const homepageContent = computed(() => strapiStore.homepageContent);
let modalInstance;

onMounted(() => {
  strapiStore.getHomePageContent();

  const productModal = document.getElementById("product-details-modal");
  modalInstance = new Modal(productModal);
  productModal.addEventListener("hidden.bs.modal", removeBackdrop);
});

onUnmounted(() => {
  if (modalInstance) {
    modalInstance.hide();
  }
});
</script>

<template>
  <section class="hero">
    <div class="overlay"></div>
    <div class="hero-text">
      <h1>{{ homepageContent?.pageTitle }}</h1>
      <p>{{ homepageContent?.companySlogan }}</p>
    </div>
  </section>
  <section
    style="
      display: flex;
      flex-direction: column;
      justify-content: center;
      margin-bottom: 80px;
    "
  >
    <h1 class="sub-heading-popular-content">Популярен избор</h1>
    <ItemCardContainer :aircoArray="homepageContent?.popularProducts" />

    <!-- Modals -->
    <ProductDetails />
  </section>
</template>

<style lang="scss" scoped>
.hero {
  background-image: url("../assets/hero-bg.jpg");
  background-attachment: fixed;
  background-position: top;
  background-repeat: no-repeat;
  background-size: contain;
  position: relative;
  height: 50vh;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  z-index: 1;
}

.hero-text {
  text-align: center;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  min-width: 80%;
  z-index: 2;

  h1 {
    font-size: 40px;
    font-weight: 800;
    color: #e5e7db;
  }

  p {
    font-size: 28px;
    font-weight: 600;
    color: #e5e7db;
  }
}

.sub-heading-popular-content {
  text-align: center;
  width: 100%;
  font-size: 28px;
  font-weight: 600;
  color: #6f6e3a;
  margin-top: 80px;
}

@media (max-width: 600px) {
  .hero {
    height: 60vh;
    background-size: cover;
  }

  .hero-text {
    min-width: 90%;

    h1 {
      font-size: 22px;
    }

    p {
      font-size: 18px;
    }
  }

  .sub-heading-popular-content {
    font-size: 28px;
    margin-top: 40px;
  }
}
</style>
