<script>
import { GoogleMap } from "vue3-google-map";
export default {
  components: { GoogleMap },
  setup() {
    const center = { lat: 43.9850903716677, lng: 22.87732768270928 };

    return { center };
  },

  mounted() {
    var map = L.map("map").setView([43.9850903716677, 22.87732768270928], 18);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    L.marker([43.98511352249798, 22.877402783274416]).addTo(map);
  },
};
</script>
<template>
  <section class="container">
    <div class="left-column">
      <div class="">
        <div class="hero-text">Био-Хоум-Инжинеринг Контакти</div>
      </div>
      <div class="content-section">
        <div class="contact-section">
          <div class="sub-heading-about">Централен офис Видин</div>
          <p>
            ул. “Цар Александър II” 3, ET3, Стая 40, 3700 гр.Видин <br />
            Тел: (+359) 888 765 249 <br />
            Тел: (+359) 888 515 069
          </p>
        </div>
        <div class="partners-section">
          <div class="sub-heading-about">Партньори</div>
          <a href="https://gree-bulgaria.com/" target="_blank">Gree България</a>
          <a href="https://www.bnpparibas-pf.bg/" target="_blank"
            >БНП Париба лични финанси</a
          >
          <a href="https://bgr.bg/en/" target="_blank">BGR Group</a>
          <a href="https://bulclima.com/" target="_blank">Bulclima</a>
        </div>
      </div>
    </div>
    <div class="right-column">
      <!-- <GoogleMap
        api-key="YOUR_API_KEY"
        style="width: 100%; height: 500px"
        :center="center"
        :zoom="15"
      >
        <Marker :options="{ position: center }" />
      </GoogleMap> -->
      <div id="map"></div>
    </div>
  </section>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: row;
  height: 100%;
  width: 100%;
  justify-content: center;
  align-items: flex-start;
}

.left-column,
.right-column {
  flex: 1;
  padding: 24px;
}

.left-column {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.content-section {
  display: flex;
  flex-direction: column;
}

.contact-section,
.partners-section {
  display: flex;
  flex-direction: column;
  margin: 16px 0;
  text-align: left;
}

.hero-text {
  text-align: left;
  width: 100%;
  font-size: 28px;
  font-weight: 800;
  color: #2e3e44;
}

.sub-heading-about {
  text-align: left;
  width: 100%;
  font-size: 20px;
  font-weight: 600;
  color: #2e3e44;
}

a {
  text-decoration: none;
  line-height: 40px;
  color: #2c3e50;
  font-size: 18px;
}

a:hover {
  background-color: transparent !important;
}

#map {
  width: 100%;
  height: 500px;
  z-index: 0;
  border-radius: 10px;
}

@media (max-width: 600px) {
  .container {
    flex-direction: column;
    margin-top: 80px;
    height: 100%;
  }
  .right-column {
    width: 100%;
  }
}
</style>
