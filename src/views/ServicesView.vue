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
    <div class="services-container">
      <div
        style="
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-items: flex-start;
          justify-content: flex-start;
          align-self: flex-start;
        "
      >
        <p style="font-size: 16px">
          {{ pageContent?.deliveryDescription }}
        </p>
      </div>
      <div
        style="
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-items: flex-start;
          align-items: center;
          align-content: flex-start;
        "
      >
        <p
          style="
            text-align: center;
            font-weight: 800;
            color: var(--vt-c-green-mute);
            font-size: 16px;
          "
        >
          Може да закупите и на изплащане с:
        </p>
        <img src="../assets/bnp-paribas.png" alt="" style="width: 15rem" />
      </div>

      <!-- <div style="width: 100%">
        <div style="width: 100%; display: flex; flex-direction: column">
          <button type="button" class="collapsible">
            КОНДЕНЗНА ВАНА<span class="material-symbols-outlined">
              expand_more
            </span>
          </button>
          <div class="content">
            <table>
              <tr>
                <td>Поставяне на Кондензна Вана</td>
                <td>100 лв.</td>
              </tr>
            </table>
            <p style="font-weight: bold">
              (Не Включва: Демонтаж на Външно тяло )
            </p>
            <p>
              Цени за демонтаж на външно тяло както следва: <br />
              9-ка-60 лв | 12-ка-60 лв | 18-ка-70 лв | 24-ка-80 лв
            </p>
          </div>
        </div>
        <div style="width: 100%; display: flex; flex-direction: column">
          <button type="button" class="collapsible">
            Демонтаж на Климатична Система<span
              class="material-symbols-outlined"
            >
              expand_more
            </span>
          </button>
          <div class="content">
            <table>
              <tr>
                <td>до 14 000 BTU : 70 лв.</td>
                <td>18 000 BTU : 80 лв.</td>
              </tr>
              <tr>
                <td>24 000 BTU : 100 лв.</td>
                <td></td>
              </tr>
              <tr>
                <td style="font-weight: bold">
                  Колони и др. климатици : по договаряне
                </td>
                <td></td>
              </tr>
            </table>
          </div>
        </div>
        <div style="width: 100%; display: flex; flex-direction: column">
          <button type="button" class="collapsible">
            Гаранционен и извънгаранцонен сервиз<span
              class="material-symbols-outlined"
            >
              expand_more
            </span>
          </button>
          <div class="content" style="display: none">
            <p>
              Всички климатици монтирани от Био-Хоум-Инжинеринг са с от 2 до 5
              години гаранция в зависимост от произвoдителя. Като всяка година
              се извършва гаранционна профилактика за да се осигури
              безпроблемната експлоатация на климатика (заплаща се
              допълнително).
            </p>
            <br />
            <p>
              Разполагаме с необходимата апаратура за ремонтиране на различни
              климатици. Гарантираме бърза реакция и професионално отношение при
              възникнал проблем. Извършваме както гаранционна така и
              извънгаранционна профилактика и сервиз.
            </p>
            <br />
            <p>
              Предлагаме извършването на следните видове ремонтни дейности:
              Подмяна компресор, Подмяна 4-ри пътен винтил, Отсраняване пропуск,
              Ремонт на Платки, Подмяна мотори, Подмяна Датчици, и всякакъв вид
              компоненти на климатика.
            </p>
            <br />
            <p>
              Цените на Извънгаранционния сервиз не могат точно да се определят.
              Поради тази причина цената се определя след предварителна
              диагностика на климатичната система. Стандартни цени :
            </p>
            <br />
            <p>
              <b style="font-weight: bold">1. ДИАГНОСТИКА: 30 лв.</b>
              ( без извършване на необходимият ремонт)<br />Ако клиентът вземе
              решение да извърши ремонта той заплаща единствено стойността на
              ремонта без стойността на диагностиката.
            </p>
            <br />
            <p>2. Разкрежаване на външно тяло в зимният период: 60 лв.</p>
          </div>
        </div>
        <div style="width: 100%; display: flex; flex-direction: column">
          <button type="button" class="collapsible">
            Профилактики<span class="material-symbols-outlined">
              expand_more
            </span>
          </button>
          <div class="content" style="display: none">
            <table>
              <tr>
                <th>
                  Стандартна Профилактика<br />
                  <p style="font-size: 12px">
                    Преглед, Замервания, Почистване със Спрей
                  </p>
                </th>
                <th></th>
              </tr>
              <tr>
                <td>до 14 000 BTU : 40 лв.</td>
                <td>18 000 BTU : 50 лв.</td>
              </tr>
              <tr>
                <td>24 000 BTU : 60 лв.</td>
                <td></td>
              </tr>
            </table>
            <br />
            <table>
              <tr>
                <th>
                  Почистване на турбина <br />
                  <p style="font-size: 12px">
                    Преглед, Замервания, Демонтиране и измиване<br />
                    на турбината на вътрешно тяло.
                  </p>
                </th>
                <th></th>
              </tr>
              <tr>
                <td>до 14 000 BTU : 80 лв.</td>
                <td>18 000 BTU : 100 лв.</td>
              </tr>
              <tr>
                <td>24 000 BTU : 110 лв.</td>
                <td></td>
              </tr>
            </table>
            <br />
            <table>
              <tr>
                <th>
                  Пълна Профилактика на Вътрешно тяло: <br />
                  <p style="font-size: 12px">
                    Демонтиране на вътрешно тяло, разглобяване на части, <br />
                    измиване на всяка негова част, връшане на клиент и <br />
                    монтаж на вътрешното тяло.
                  </p>
                </th>
                <th></th>
              </tr>
              <tr>
                <td>до 14 000 BTU : 190 лв.</td>
                <td>18 000 BTU : 190 лв.</td>
              </tr>
              <tr>
                <td>24 000 BTU : 60 лв.</td>
                <td></td>
              </tr>
            </table>
          </div>
        </div>
      </div> -->
      <div class="services-container-new">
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
            <h3 v-if="item.type === 'paragraph'" style="font-weight: bold">
              {{ item.children[0].text }}
            </h3>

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
          <h3 v-if="item.type === 'paragraph'" style="font-weight: bold">
            {{ item.children[0].text }}
          </h3>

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
          <h3 v-if="item.type === 'paragraph'" style="font-weight: bold">
            {{ item.children[0].text }}
          </h3>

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
          <p v-if="item.type === 'paragraph'" style="font-weight: bold">
            {{ item.children[0].text }}
          </p>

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
  margin-top: 2rem;
  column-gap: 1rem;
  row-gap: 1rem;
}

.services-container-new {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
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

table {
  width: 100%;
  margin: auto;
  border-collapse: collapse;
}

th {
  font-size: 16px;
  font-weight: bold;
}

td,
th {
  border: 1.5px solid var(--vt-c-green-mute);
  text-align: left;
  padding: 8px;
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
