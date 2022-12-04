<script setup>
import { RouterLink } from "vue-router";
import { onMounted, ref } from "vue";

//variables
const scrollPosition = ref(null);
const mobile = ref(true);
const mobileNav = ref(false);
const windowWidth = ref(null);

//functions
function toggleMobileNav() {
  mobileNav.value = !mobileNav.value;
}

function checkScreen() {
  windowWidth.value = window.innerWidth;
  if (windowWidth.value <= 750) {
    mobile.value = true;
    return;
  }

  mobile.value = false;
  mobileNav.value = false;
  return;
}

onMounted(() => {
  window.addEventListener("resize", checkScreen);
  checkScreen();
});
</script>

<template>
  <header :class="{ 'scrolled-nav': scrollPosition }">
    <nav>
      <div class="branding">
        <a href="/"
          ><img
            alt="Vue logo"
            class="logo"
            src="@/assets/Bio_logo-1024x603.png"
            width="90"
            height="56"
        /></a>
      </div>
      <ul v-show="!mobile" class="navigation">
        <li>
          <RouterLink class="link" to="/">Начало</RouterLink>
        </li>
        <li class="dropdown">
          <a class="link">Климатици</a>
          <div class="dropdown-content">
            <RouterLink class="link" to="/gree/klimatici"
              >Климатици Gree</RouterLink
            >
            <RouterLink class="link" to="/crystal/klimatici"
              >Климатици Crystal</RouterLink
            >
            <RouterLink class="link" to="/williams/klimatici"
              >Климатици Williams</RouterLink
            >
          </div>
        </li>
        <li class="dropdown">
          <a class="link">Други продукти</a>
          <div class="dropdown-content">
            <RouterLink class="link" to="/termopompi">Термопомпи</RouterLink>
          </div>
        </li>
        <li><RouterLink class="link" to="/services">Услуги</RouterLink></li>
        <li>
          <RouterLink class="link" to="/about">За нас</RouterLink>
        </li>
      </ul>
      <div v-show="mobile" class="icon">
        <i
          @click="toggleMobileNav"
          class="material-icons"
          :class="{ 'icon-active': mobileNav }"
          style="font-size: 24px"
          >menu</i
        >
      </div>
      <transition name="mobile-nav">
        <ul v-show="mobileNav" class="dropdown-nav">
          <li>
            <RouterLink class="link" to="/">Начало</RouterLink>
          </li>
          <li class="dropdown">
            <a class="link">Климатици</a>
            <div class="dropdown-content">
              <div class="dropdown-content">
                <RouterLink class="link" to="/gree/klimatici"
                  >Климатици Gree</RouterLink
                >
                <RouterLink class="link" to="/crystal/klimatici"
                  >Климатици Crystal</RouterLink
                >
                <RouterLink class="link" to="/williams/klimatici"
                  >Климатици Williams</RouterLink
                >
              </div>
            </div>
          </li>
          <li class="dropdown">
            <a class="link">Други продукти</a>
            <div class="dropdown-content">
              <RouterLink class="link" to="/termopompi">Термопомпи</RouterLink>
            </div>
          </li>
          <li><RouterLink class="link" to="/services">Услуги</RouterLink></li>
          <li>
            <RouterLink class="link" to="/about">За нас</RouterLink>
          </li>
        </ul>
      </transition>
    </nav>
  </header>
</template>

<style lang="scss" scoped>
header {
  position: fixed;
  top: 0;
  left: 0;
  background-color: var(--vt-c-green-mute);
  z-index: 99;
  width: 100%;
  color: #fff;
  transition: 0.5s ease all;
  /* margin-bottom: 80px; */

  nav {
    display: flex;
    flex-direction: row;
    padding: 12px 0;
    transition: 0.5s ease all;
    width: 90%;
    margin: 0 auto;
    @media (min-width: 1140px) {
      max-width: 1140px;
    }

    ul,
    .link {
      font-weight: 500;
      color: #fff;
      list-style: none;
      text-decoration: none;
    }

    li {
      text-transform: uppercase;
      padding: 16px;
      margin-left: 16px;
    }

    .link {
      font-size: 14px;
      transition: 0.5s ease all;
      padding-bottom: 4px;
      border-bottom: 1px solid transparent;

      &:hover {
        color: #00afea;
        border-color: #00afea;
      }
    }

    .branding {
      display: flex;
      align-items: center;
    }

    .navigation {
      display: flex;
      align-items: center;
      flex: 1;
      justify-content: flex-end;
    }

    .icon {
      display: flex;
      align-items: center;
      position: absolute;
      top: 0;
      right: 24px;
      height: 100%;

      i {
        cursor: pointer;
        transition: 0.5s ease all;
      }
    }

    .icon-active {
      transform: rotate(90deg);
    }

    .dropdown-nav {
      display: flex;
      flex-direction: column;
      position: fixed;
      width: 100%;
      max-width: 250px;
      height: 100%;
      background-color: #fff;
      top: 0;
      left: 0;

      li {
        margin-left: 0;
        .link {
          color: #000;
        }
      }
    }

    .mobile-nav-enter-active,
    .mobile-nav-leave-active {
      transition: 1s ease all;
    }

    .mobile-nav-enter-from,
    .mobile-nav-leave-to {
      transform: translateX(-250px);
    }

    .mobile-nav-enter-to {
      transform: translateX(0);
    }

    .dropdown {
      position: relative;
      display: inline-block;
      transition: 0.5s ease all;

      .dropdown-content {
        display: none;
        position: absolute;
        background-color: #f1f1f1;
        min-width: 160px;
        box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
        z-index: 1000000;

        a {
          color: black;
          padding: 12px 16px;
          text-decoration: none;
          display: block;
        }

        a:hover {
          background-color: #ddd;
        }
      }

      &:hover {
        .dropdown-content {
          display: block;
        }
      }
    }
  }
}
</style>
