<script setup>
import AboutUsInfo from './footer/AboutUsInfo.vue';
import ClearifyInfo from './footer/ClearifyInfo.vue';
import CopyRightInfo from './footer/CopyRightInfo.vue';
</script>

<template>
    <footer class="w-full h-auto relative">
        <!-- Deco -->
        <div class="w-full h-fit relative top-0 left-0 z-10">
            <img
                src="@/assets/images/official/footer_bg.webp"
                alt=""
                class="w-full"
            />
            <div
                class="w-1/3 lg:w-[300px] absolute min-[1450px]:-top-20 -left-12 -top-[49px]"
            >
                <img src="@/assets/images/official/floating_04.webp" alt="" />
            </div>
        </div>
        <!-- Content -->
        <div
            class="w-full h-[120%] relative top-0 left-0 -mt-6 flex justify-center items-center flex-col lg:px-28 text-white pt-6"
        >
            <AboutUsInfo />
            <ClearifyInfo />
            <CopyRightInfo />
        </div>
    </footer>
</template>

<style scoped>
.red-envolope {
    width: 300px;
}

/* 模糊化 內容區塊與裝飾圖片之間的線 */
.shadow-blur {
    box-shadow: 0 0 100px 20px rgba(219, 42, 17, 0.5);
}

/* 最小桌機以上 */
@media only screen and (min-width: 1280px) {
    .red-envolope {
        width: 300px;
    }
}

/* 最小桌機以下，非平板 */
@media only screen and (min-width: 992px) and (max-width: 1279px) {
    .red-envolope {
        width: 300px;
    }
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
    .red-envolope {
        width: 100px;
    }
}
</style>
