<script setup>
import { ref } from 'vue';
import NavDesktop from './menu/NavDesktop';
import NavMobile from './menu/NavMobile';
const isMenuOpen = ref(false);
const handleMenuOpen = (isOpen) => {
    isMenuOpen.value = isOpen;
};
</script>

<template>
    <nav
        class="bg-header bg-cover bg-no-repeat fixed z-30 w-[96%] left-[2%] top-[26px] flex justify-center h-[72px] text-[14px] rounded-[16px] border-4 border-lightGray px-6"
    >
        <NavDesktop class="nav-desktop" />
        <NavMobile
            class="nav-mobile"
            v-model="isMenuOpen"
            @update:modelValue="handleMenuOpen"
        />
    </nav>
    <div
        v-show="!isMenuOpen"
        class="logo-box flex items-center fixed top-0 z-30"
    >
        <RouterLink to="/">
            <img
                class="w-60 xs:w-full"
                src="@/assets/images/logoGif.gif"
                alt=""
            />
        </RouterLink>
    </div>
</template>

<style scoped>
.nav-desktop {
    display: none;
}

.nav-mobile {
    display: none;
}

.logo-box {
    max-width: 280px;
    height: 120px;
    top: -15px;
    margin-top: 20px;
    left: 90px;
}

/* 非平板 landscape，小尺寸 筆電 & Mac 以上 */
/* 最小桌機以上 */
@media only screen and (min-width: 1367px) {
    .nav-desktop {
        display: block;
    }

    .nav-mobile {
        display: none;
    }
    .logo-box {
        display: block;
    }
}

/* 最小桌機以下，非平板 */
@media only screen and (min-width: 992px) and (max-width: 1480px) {
    .nav-desktop {
        display: none;
    }

    .nav-mobile {
        display: block;
        z-index: 50;
    }
}

/* 平板以下 */
@media only screen and (max-width: 991px) {
    .nav-desktop {
        display: none;
    }

    .nav-mobile {
        display: block;
        z-index: 50;
    }
    .logo-box {
        left: 20px;
    }
}

/* 平板 */
/* @media only screen and (min-width: 768px) and (max-width: 991px) {
} */

/* 平板 landscape */
/* @media only screen and (min-width: 768px) and (orientation: landscape) {
} */

/* 手機以下 */
@media only screen and (max-width: 480px) {
    .nav-desktop {
        display: none;
    }

    .nav-mobile {
        display: block;
        z-index: 50;
    }
    .logo-box {
        left: 10px;
    }
}
</style>
