<script setup>
import { onMounted } from "vue";
import { SITE_CONTENT } from "../shop.data";
const coll = document.getElementsByClassName("collapsible");
let i;

onMounted(() => {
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
      Доставка на климатици за Видин
    </h3>
    <p style="font-size: 16px">
      За Видин климатика ще бъде доставен безплатно в деня на монтажа до
      посочения адрес – включително и пренасяне до дадения етаж (за крайни
      клиенти). Монтажът се извършва в най-кратки срокове след поръчката и с
      предварителна уговорка. Спазват се всички изисквания на производителя,
      правилно се избира положението на вътрешното и външното тяло, свързват се
      тръбите, задължително се вакуумира цялата система за да се провери за
      пропуски и след това климатика се изпробва.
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
          Извършваме доставки и монтажи в цялата страна, като това става след
          предварителна уговорка за деня и условията на доставка. Транспортът
          извън гр. Видин се заплаща допълнително.
          <li style="font-weight: 800; color: var(--vt-c-green-mute)">
            Транспорт Район Видин: 1,50лв. на км.
          </li>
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
      <div style="width: 100%">
        <button type="button" class="collapsible">
          Монтаж на Климатична Система
          <span class="material-symbols-outlined"> expand_more </span>
        </button>
        <div class="content">
          <table>
            <tr>
              <th style="font-weight: 600">Стандартен Монтаж до 3 л.м.</th>
              <th></th>
              <th></th>
            </tr>
            <tr>
              <td></td>
              <td>до 12 000 BTU : 280 лв.</td>
              <td>18 000 BTU : 330 лв.</td>
            </tr>
            <tr>
              <td></td>
              <td>14 000 BTU : 300 лв.</td>
              <td>24000 BTU : 330 лв.</td>
            </tr>
            <tr>
              <td style="font-weight: 600">
                Колони и др. климатици : по договаряне
              </td>
              <td></td>
              <td></td>
            </tr>
          </table>
        </div>
      </div>
      <div style="width: 100%; display: flex; flex-direction: column">
        <button type="button" class="collapsible">
          СТАНДАРТЕН МОНТАЖ ВКЛЮЧВА<span class="material-symbols-outlined">
            expand_more
          </span>
        </button>
        <div class="content">
          <p v-html="SITE_CONTENT.standardMounting"></p>
          <p style="font-weight: bold">
            Всичко извън упоменатото се заплаща допълнително след уговорка с
            клиента.
          </p>
        </div>
      </div>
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
          Демонтаж на Климатична Система<span class="material-symbols-outlined">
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
            години гаранция в зависимост от произвoдителя. Като всяка година се
            извършва гаранционна профилактика за да се осигури безпроблемната
            експлоатация на климатика (заплаща се допълнително).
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
}
</style>
