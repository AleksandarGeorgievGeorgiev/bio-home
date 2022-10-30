<script>
import { GoogleMap, Marker } from "vue3-google-map";
export default {
  components: { GoogleMap, Marker },
  setup() {
    const center = { lat: 43.9850903716677, lng: 22.87732768270928 };

    return { center };
  },
};
</script>
<template>
  <section
    class="about"
    style="
      display: flex;
      flex-direction: column;
      justify-content: center;
      margin-top: 80px;
      margin-bottom: 4.25rem;
    "
  >
    <div class="hero-text">
      <h1>За нас</h1>
    </div>
    <div class="content-section" style="">
      <div style="margin: 16px 16px; text-align: center">
        <div class="sub-heading-about" style="margin-bottom: 24px">
          Контакти
        </div>
        <p style="line-height: 40px; font-size: 18px">
          ул. “Цар Александър II” 3, ET3, Стая 40, 3700 гр.Видин <br />
          Тел: (+359) 888 765 249 <br />
          Тел: (+359) 888 515 069
        </p>
      </div>
      <div
        style="
          display: flex;
          flex-direction: column;
          text-align: center;
          margin: 16px 16px;
        "
      >
        <div class="sub-heading-about" style="margin-bottom: 24px; width: 100%">
          Партньори
        </div>
        <a href="https://gree-bulgaria.com/" target="_blank">Gree България</a>
        <a href="https://www.bnpparibas-pf.bg/" target="_blank"
          >БНП Париба лични финанси</a
        >
        <a href="https://bgr.bg/en/" target="_blank">BGR Group</a>
        <a href="https://bulclima.com/" target="_blank">Bulclima</a>
      </div>
    </div>
    <GoogleMap
      api-key="AIzaSyDjYISuoA_jY1RVOFJcJCBCsawdaVylcMc"
      style="width: 100%; height: 500px"
      :center="center"
      :zoom="15"
    >
      <Marker :options="{ position: center }" />
    </GoogleMap>
  </section>
</template>

<style scoped>
.content-section {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  margin-bottom: 80px;
}
.hero-text {
  text-align: center;
  width: 100%;
  font-size: 40px;
  font-weight: 800;
  color: rgba(0, 0, 0, 0.4);
}

.sub-heading-about {
  text-align: center;
  width: 100%;
  font-size: 28px;
  font-weight: 400;
  color: rgba(0, 0, 0, 0.4);
}

a {
  text-decoration: none;
  line-height: 40px;
  color: #2c3e50;
  font-size: 18px;
}

a:hover {
  background-color: #fff !important;
}

@media (min-width: 600px) {
  .content-section {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
