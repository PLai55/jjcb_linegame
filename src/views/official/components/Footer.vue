<script setup>
import AboutUsInfo from './footer/AboutUsInfo.vue';
import ClearifyInfo from './footer/ClearifyInfo.vue';
import CopyRightInfo from './footer/CopyRightInfo.vue';
</script>

<template>
    <footer class="w-full h-auto">
        <!-- Deco -->
        <div class="w-full h-fit relative top-0 left-0 z-10">
            <img
                src="@/assets/images/official/footer-bg.png"
                alt=""
                class="w-full"
            />
        </div>
        <div class="red-envolope h-auto relative top-0 left-0 z-50 mt-[-340px]">
            <img src="@/assets/images/official/red-envolope.png" alt="" />
        </div>
        <!-- Content -->
        <div
            class="w-full h-[120%] relative top-0 left-0 z-20 mt-[-24px] flex justify-center items-center flex-col bg-[#DB2A11] px-[120px] shadow-blur text-[#ffffff] pt-[24px]"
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
