<script setup>
import { onMounted, computed } from "vue";
import { useStrapiStore } from "@/store/strapi";
import NestedList from "@/components/NestedList.vue";

const coll = document.getElementsByClassName("collapsible");
let i;

const strapiStore = useStrapiStore();

const pageContent = computed(() => strapiStore.servicePageContent);

onMounted(() => {
  //fetch page content
  strapiStore.getServicePageContent();

  for (i = 0; i < coll.length; i++) {
    coll[i].addEventListener("click", function () {
      this.classList.toggle("active");
      var content = this.nextElementSibling;
      if (content.style.display === "block") {
        content.style.display = "none";
      } else {
        content.style.display = "block";
      }
    });
  }
});
</script>
<template>
  <section
    class="services"
    style="
      display: flex;
      flex-direction: column;
      justify-content: center;
      margin: 0 2rem;
    "
  >
    <h3 style="font-weight: 600; text-align: center; font-size: 40px">
      {{ pageContent?.title }}
    </h3>
    <p style="font-size: 16px">
      {{ pageContent?.description }}
    </p>
    <div class="services-container-new">
      <div>
        <div class="service-item-container" style="margin-bottom: 1rem">
          <span style="font-weight: 500">
            {{ pageContent?.deliveryDescription }}
          </span>
        </div>
        <div
          class="service-item-container"
          v-if="
            pageContent?.mountingPrices && pageContent?.mountingPrices.length
          "
        >
          <div
            v-for="(item, index) in pageContent?.mountingPrices"
            :key="index"
          >
            <span v-if="item.type === 'paragraph'" style="font-weight: 500">
              {{ item.children[0].text }}
            </span>

            <!-- Handle the list type -->
            <NestedList v-if="item.type === 'list'" :listData="item" />
          </div>
        </div>
      </div>
      <div
        class="service-item-container"
        v-if="
          pageContent?.standardMounting && pageContent?.standardMounting.length
        "
      >
        <div
          v-for="(item, index) in pageContent?.standardMounting"
          :key="index"
        >
          <span v-if="item.type === 'paragraph'" style="font-weight: 500">
            {{ item.children[0].text }}
          </span>

          <!-- Handle the list type -->
          <NestedList v-if="item.type === 'list'" :listData="item" />
        </div>
      </div>

      <div
        class="service-item-container"
        v-if="
          pageContent?.maintenanceDescription &&
          pageContent?.maintenanceDescription.length
        "
      >
        <div
          v-for="(item, index) in pageContent?.maintenanceDescription"
          :key="index"
        >
          <span v-if="item.type === 'paragraph'" style="font-weight: 500">
            {{ item.children[0].text }}
          </span>

          <!-- Handle the list type -->
          <NestedList v-if="item.type === 'list'" :listData="item" />
        </div>
      </div>

      <div
        class="service-item-container"
        v-if="
          pageContent?.warrantyDescription &&
          pageContent?.warrantyDescription.length
        "
      >
        <div
          v-for="(item, index) in pageContent?.warrantyDescription"
          :key="index"
        >
          <span v-if="item.type === 'paragraph'" style="font-weight: 500">
            {{ item.children[0].text }}
          </span>

          <br />

          <NestedList v-if="item.type === 'list'" :listData="item" />
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.services {
  padding: 2rem 10rem 2rem 10rem;
}
.services-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  align-items: flex-start;
  justify-items: center;
  // margin-top: 2rem;
  column-gap: 1rem;
  row-gap: 1rem;
}

.services-container-new {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  align-items: flex-start;
  justify-items: flex-start;
  margin-top: 2rem;
  column-gap: 1rem;
  row-gap: 1rem;
}

.collapsible {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  text-align: center;
  text-transform: uppercase;
  font-weight: 600;
  font-size: 16px;
  border-radius: 16px;
  background: transparent;
  border: 3px solid var(--vt-c-green-mute);
  color: var(--vt-c-green-mute);
}

.active,
.collapsible:hover {
  background-color: var(--vt-c-green-mute);
  color: #fff;
}

.content {
  position: relative;
  padding: 1rem;
  overflow: hidden;
  display: block;
  transition: 0.3s;
}

@media (max-width: 600px) {
  .services {
    padding: 0;
    padding-bottom: 1rem;
  }
  .services .services-container {
    grid-template-columns: repeat(1, 1fr);
    margin: 0;
  }
  .services .services-container-new {
    grid-template-columns: repeat(1, 1fr);
    margin: 0;
  }
  .service-item-container {
    min-width: 100%;
  }
}

.service-item-container {
  display: flex;
  flex-direction: column;
  justify-content: start;
  align-items: start;
  align-self: start;
  background-color: rgba(255, 255, 255, 0.8) !important;
  /* Add shadows to create the "card" effect */
  box-shadow: 0 2px 6px 0 rgba(0, 0, 0, 0.3);
  transition: 0.3s;
  border-radius: 5px;
  width: 100%;
  padding: 1rem;
}
</style>
