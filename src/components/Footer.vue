<script setup>
function backToTop() {
  window.scrollTo(0, 0);
}
</script>

<template>
  <footer class="footer-wrapper" style="left: 0; bottom: 0">
    <div class="rights" style="display: flex; flex-direction: row; width: 100%">
      <div class="left-side" style="flex: 5 0">
        © 2022 Био-Хоум-Инжинеринг ООД &nbsp;
      </div>
      <div style="flex: 6 0">
        Работно време&nbsp;:&nbsp; Понеделник - Петък&nbsp;:&nbsp;09:00 ч -
        17:00 ч
      </div>
      <div class="icon-wrapper" @click="backToTop">
        <i class="material-icons" style="font-size: 32px">expand_less</i>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
footer {
  background-color: var(--vt-c-green-mute);
  z-index: 99;
  width: 100%;
  color: #fff;
  transition: 0.5s ease all;

  .rights {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 0 32px;

    .icon-wrapper {
      display: flex;
      flex-direction: column;
      width: 100%;
      text-align: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      background-color: rgba(255, 34, 34, 0.7);
      margin: 10px 0;
      cursor: pointer;
      border-radius: 50%;

      i {
        justify-self: center;
      }
    }
  }
}

@media (max-width: 600px) {
  .rights {
    display: grid !important;
    grid-template-columns: repeat(1, 1fr) !important;
    align-content: flex-end;
  }
}
</style>
