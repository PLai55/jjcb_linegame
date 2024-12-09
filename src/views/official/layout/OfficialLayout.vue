<script setup>
import { RouterView } from 'vue-router';
import Menu from '../components/Menu';
import Footer from '../components/Footer';
</script>

<template>
    <div class="official-bg w-full h-full text-center overflow-y-auto">
        <Menu />
        <div class="mt-[72px] pt-[90px]">
            <div class="flex justify-center">
                <RouterView class="router-view max-w-[1800px]" />
            </div>
            <Footer class="w-full" />
        </div>
    </div>
    <!-- </div> -->
</template>

<style scoped>
.router-view {
    padding-left: 100px;
    padding-right: 100px;
}

.official-bg {
    background-image: url('@/assets/images/official/official-bg.jpg');
    background-size: cover;
    background-repeat: no-repeat;
}

/* 最小桌機以上 */
@media only screen and (min-width: 1280px) {
}

/* 最小桌機以下，非平板 */
@media only screen and (min-width: 992px) and (max-width: 1279px) {
}

/* 平板以下 */
@media only screen and (max-width: 991px) {
}

/* 平板 */
@media only screen and (min-width: 768px) and (max-width: 991px) {
}

/* 平板 landscape */
@media only screen and (min-width: 768px) and (orientation: landscape) {
}

/* 手機以下 */
@media only screen and (max-width: 480px) {
    .router-view {
        padding-left: 24px;
        padding-right: 24px;
        padding-bottom: 200px;
    }
}
</style>
