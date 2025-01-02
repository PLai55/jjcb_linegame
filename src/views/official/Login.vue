<script setup>
import DividerMini from '@/components/visuals/DividerMini';
import { onMounted, ref } from 'vue';
import AOS from 'aos';
import 'aos/dist/aos.css';

const images = [
    new URL('@/assets/images/official/slogan_01.png', import.meta.url).href,
    new URL('@/assets/images/official/slogan_05.png', import.meta.url).href
];
const currentImageIndex = ref(0);

const startImageRotation = () => {
    setInterval(() => {
        currentImageIndex.value = (currentImageIndex.value + 1) % images.length;
    }, 3000);
};

onMounted(() => {
    startImageRotation();
    AOS.init({
        once: false
    });
});
</script>

<template>
    <div class="flex flex-col">
        <div>
            <div
                class="relative h-[800px] w-screen bg-main bg-no-repeat bg-top pt-20"
            >
                <div class="w-1/2 mx-auto">
                    <transition-group
                        name="fade"
                        tag="div"
                        class="w-full h-full relative"
                    >
                        <img
                            v-for="(image, index) in images"
                            :key="index"
                            :src="image"
                            alt=""
                            class="absolute top-0 left-0 object-cover animate-zoomInOut"
                            v-show="currentImageIndex === index"
                        />
                    </transition-group>
                </div>
                <div
                    class="absolute inset-y-0 bg-maskA w-full bg-no-repeat bg-bottom"
                ></div>
            </div>
        </div>
        <div class="w-full pt-20 relative bg-maskB bg-no-repeat">
            <img
                class="absolute bottom-24 right-24 w-1/3"
                src="@/assets/images/official/floating_01.png"
                alt=""
            />
            <div class="w-2/5 flex justify-center">
                <div class="relative">
                    <h2 class="text-left text-5xl">平台特色</h2>
                    <span
                        class="z-[1] absolute -bottom-8 left-0 text-transparent text-[120px]"
                        style="-webkit-text-stroke: 1.6px #8572a6"
                    >
                        Feature
                    </span>
                </div>
            </div>
            <p>使用手機掃描QRCode開啟嘿鳳梨遊戲大廳！</p>
            <div class="w-[300px] h-[300px]">
                <img
                    src="@/assets/images/official/qr-code.png"
                    alt=""
                    class="qr-code"
                />
            </div>
            <p>LINE 應用程式專用功能</p>
            <p>請用 LINE 掃描行動條碼來顯示內容</p>
        </div>
    </div>
</template>

<style scoped>
.diveder-mini {
    width: 88px;
    height: 8px;
    background-color: #fbc323;
    position: relative;
    left: calc(50% - 44px);
    top: 0;
}

.qr-code {
    background-size: contain;
    background-repeat: no-repeat;
    width: 300px;
    height: 300px;
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 1s ease-in-out;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
    opacity: 1;
}
</style>
