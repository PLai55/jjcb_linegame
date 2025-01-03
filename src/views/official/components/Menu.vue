<script setup>
import { ref } from 'vue';
import NavDesktop from './menu/NavDesktop';
import NavMobile from './menu/NavMobile';

const isMenuOpen = ref(false);
const handleMenuOpen = (isOpen) => {
    console.log('handleMenuOpen', isOpen);
    isMenuOpen.value = isOpen;
    console.log('isMenuOpen', isMenuOpen.value);
};
</script>

<template>
    <nav
        class="bg-navBg fixed w-[96%] left-[2%] top-[26px] z-20 flex justify-center h-[72px] text-[14px] rounded-[16px] border-4 border-lightGray px-6"
    >
        <NavDesktop class="nav-desktop" />
        <NavMobile
            class="nav-mobile"
            v-model="isMenuOpen"
            @update:modelValue="handleMenuOpen"
        />
    </nav>
    <div v-if="!isMenuOpen" class="logo-box fixed top-0 z-40">
        <RouterLink to="/">
            <img
                class="w-full hidden lg:block"
                src="@/assets/images/logoGif.gif"
                alt=""
            />
        </RouterLink>
    </div>
</template>

<style scoped>
.nav-bar {
    background-image: url('@/assets/images/official/nav-bg.jpeg');
    background-size: cover;
    background-repeat: no-repeat;
}

.nav-desktop {
    display: none;
}

.nav-mobile {
    display: none;
}

.logo-box {
    width: 280px;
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
@media only screen and (min-width: 992px) and (max-width: 1366px) {
    .nav-desktop {
        display: none;
    }

    .nav-mobile {
        display: block;
    }

    .logo-box {
        display: none;
    }
}

/* 平板以下 */
@media only screen and (max-width: 991px) {
    .nav-desktop {
        display: none;
    }

    .nav-mobile {
        display: block;
    }

    .logo-box {
        width: 130px;
        margin-top: 30px;
        left: 40px;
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
    }

    .logo-box {
        width: 130px;
        margin-top: 30px;
        left: 20px;
    }
}
</style>
