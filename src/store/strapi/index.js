import { defineStore } from "pinia";
import axios from "../../config/axios";
import { ref } from "vue";

export const useStrapiStore = defineStore("strapiStore", {
  state: () => ({
    homepageContent: null,
    greeAircoContent: null,
    crystalAircoContent: null,
    williamsAircoContent: null,
    servicePageContent: null,
    heatingPumpsPageContent: null,
    selectedProduct: ref(null),
  }),
  actions: {
    setSelectedProduct(product) {
      this.selectedProduct = product;
    },
    async getHomePageContent() {
      try {
        const response = await axios().get(
          "/home-pages?populate=popularProducts.productImage&locale=bg"
        );

        console.log(response.data.data[0].attributes);

        this.homepageContent = response.data.data[0].attributes;
      } catch (e) {
        console.error(e);
      }
    },

    async getGreeAircoContent() {
      try {
        const response = await axios().get(
          "/gree-pages?populate=greeProduct.productImage&locale=bg"
        );

        console.log(response.data.data[0].attributes);

        this.greeAircoContent = response.data.data[0].attributes;
      } catch (e) {
        console.error(e);
      }
    },

    async getCrystalAircoContent() {
      try {
        const response = await axios().get(
          "/crystal-pages?populate=crystalProduct.productImage,crystalFloorAirco.productImage&locale=bg"
        );

        console.log(response.data.data[0].attributes);

        this.crystalAircoContent = response.data.data[0].attributes;
      } catch (e) {
        console.error(e);
      }
    },

    async getWilliamsAircoContent() {
      try {
        const response = await axios().get(
          "/williams-pages?populate=williamsProduct.productImage&locale=bg"
        );

        console.log(response.data.data[0].attributes);

        this.williamsAircoContent = response.data.data[0].attributes;
      } catch (e) {
        console.error(e);
      }
    },

    async getServicePageContent() {
      try {
        const response = await axios().get(
          "/services-pages?populate=*&locale=bg"
        );

        console.log(response.data.data[0].attributes);

        this.servicePageContent = response.data.data[0].attributes;
      } catch (e) {
        console.error(e);
      }
    },

    async getHeatingPumpsPageContent() {
      try {
        const response = await axios().get(
          "/heating-pump-pages?populate=atlanticPumps.pump.productImage&populate=williamsPumps.pump.productImage&populate=crystalPumps.pump.productImage&locale=bg"
        );

        console.log(
          "heatingPumpsPageContent",
          response.data.data[0].attributes
        );

        this.heatingPumpsPageContent = response.data.data[0].attributes;
      } catch (e) {
        console.error(e);
      }
    },
  },
});
