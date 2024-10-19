<script setup>
import { initFlowbite, Modal } from "flowbite";
import { computed, onMounted } from "vue";
import { useStrapiStore } from "../../store/strapi";
import { removeBackdrop } from "../../utils/modalHelper";

const strapiStore = useStrapiStore();
const baseUrl = import.meta.env.VITE_STRAPI_BASE_URL;
const selectedItem = computed(() => strapiStore.selectedProduct);

let modalInstance;

const imageUrl = computed(
  () =>
    `${baseUrl}${selectedItem?.value?.productImage?.data?.attributes?.url}` ||
    ""
);

const closeModal = () => {
  modalInstance.hide();
  modalInstance.destroy();
  removeBackdrop();
};

onMounted(() => {
  initFlowbite();

  const productModal = document.getElementById("product-details-modal");
  modalInstance = new Modal(productModal);

  productModal.addEventListener("hidden.bs.modal", removeBackdrop);
});
</script>

<template>
  <div
    id="product-details-modal"
    data-modal-target="product-details-modal"
    data-modal-backdrop="static"
    tabindex="-1"
    aria-hidden="true"
    class="hidden overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center md:inset-0 backdrop-blur-sm bg-[#2e3e44] bg-opacity-40 h-screen"
  >
    <div
      class="relative bg-white rounded-lg w-full max-w-2xl h-auto max-h-[88vh] overflow-y-auto"
    >
      <!-- Modal content -->
      <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
        <!-- Modal header -->
        <div
          class="flex items-start justify-between p-5 border-b rounded-t dark:border-gray-600"
        >
          <h3
            class="text-xl font-semibold text-gray-900 lg:text-2xl dark:text-white"
          >
            {{ selectedItem?.title }}
          </h3>
          <button
            id="closeButton"
            type="button"
            class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white"
            @click="closeModal"
          >
            <svg
              class="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clip-rule="evenodd"
              ></path>
            </svg>
          </button>
        </div>
        <!-- Modal body -->
        <div class="flex flex-col justify-center p-6 space-y-6">
          <div class="w-64 h-64 self-center">
            <img
              :src="imageUrl"
              style="width: 100%"
              alt="Product image"
              class="object-contain w-full h-full max-w-full m-x-auto"
            />
          </div>
          <p>
            {{ selectedItem?.longDescription }}
          </p>

          <button
            v-if="selectedItem?.videoPath"
            type="button"
            class="w-40 text-white bg-teal-300 focus:outline-none rounded-lg px-5 py-2.5 text-center self-end"
            style="background-color: #7899a0"
          >
            <a
              :href="selectedItem?.videoPath"
              class="text-white font-bold text-base hover:bg-transparent"
            >
              Видео
            </a>
          </button>
        </div>
        <!-- Modal footer -->
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Add any additional styling here */
</style>
