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
    <div
      style="
        width: 100%;
        display: flex;
        flex-direction: row;
        justify-content: around;
        margin-bottom: 80px;
      "
    >
      <div style="flex: 6; margin: 16px 16px; text-align: center">
        <div class="sub-heading-about" style="margin-bottom: 24px">
          Контакти
        </div>
        <p style="line-height: 40px; font-size: 18px">
          ул. “Цар Александър II” 3, ET3, Стая 40, 3700 гр.Видин <br />
          Тел: (+359) 888 765 249 <br />
          Тел: (+359) 888 515 069
        </p>
      </div>
      <!-- <div style="flex: 6; text-align: center; margin: 16px 16px">
        <div class="sub-heading-about" style="margin-bottom: 24px; width: 100%">
          Партньори
        </div>
        <div style="width: 100%">
          <img
            src="https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/bnppariba.png?alt=media&token=1029ad47-806a-4861-a3fe-37fcff901886"
            alt="bnp pariba"
            style="width: 100%; transform: scale(0.5)"
          />
          <img
            src="https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/gree.png?alt=media&token=6b748f30-e174-4ef4-886a-bca6d814e600"
            alt="gree"
            style="width: 100%; transform: scale(0.5)"
          />
          <img
            src="https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/Screenshot_2-1.png?alt=media&token=8faa4c86-f01c-4032-9780-ee5741f9b06d"
            alt="bgr group"
            style="width: 100%; transform: scale(0.5)"
          />
        </div>
      </div> -->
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

<style>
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
</style>
