<script setup>
import Footer from '@/components/official/Footer';
import Menu from '@/components/official/Menu';
import { RouterView } from 'vue-router';
</script>

<template>
    <div
        class="bg-official bg-no-repeat bg-cover w-full h-full text-center overflow-y-auto overflow-x-hidden"
    >
        <Menu />
        <div>
            <div class="flex justify-center">
                <RouterView />
            </div>
            <Footer class="w-full" />
        </div>
    </div>
    <!-- </div> -->
</template>

<style scoped>
/* .router-view {
    padding-left: 100px;
    padding-right: 100px;
} */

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
