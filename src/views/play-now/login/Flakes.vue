<script setup>
import { ref, onMounted } from 'vue';
import hb01 from '@/assets/images/play-now/hb-01.png';
import hb02 from '@/assets/images/play-now/hb-02.png';
import hb03 from '@/assets/images/play-now/hb-03.png';
import hb04 from '@/assets/images/play-now/hb-04.png';
import hb05 from '@/assets/images/play-now/hb-05.png';
import hb06 from '@/assets/images/play-now/hb-06.png';
import hb07 from '@/assets/images/play-now/hb-07.png';
import hb08 from '@/assets/images/play-now/hb-08.png';
import hb09 from '@/assets/images/play-now/hb-09.png';
import hb10 from '@/assets/images/play-now/hb-10.png';
import hb11 from '@/assets/images/play-now/hb-11.png';
import hb12 from '@/assets/images/play-now/hb-12.png';
import hb13 from '@/assets/images/play-now/hb-13.png';

const flakes = ref([
    {
        url: hb01
    },
    {
        url: hb02
    },
    {
        url: hb03
    },
    {
        url: hb04
    },
    {
        url: hb05
    },
    {
        url: hb06
    },
    {
        url: hb07
    },
    {
        url: hb08
    },
    {
        url: hb09
    },
    {
        url: hb10
    },
    {
        url: hb11
    },
    {
        url: hb12
    },
    {
        url: hb13
    }
]);

onMounted(() => {
    const honbaoflakes = document.querySelector('.honbaoflakes');
    flakes.value.forEach((flake, index) => {
        const flakeElement = honbaoflakes.children[index];
        const duration = 1 + Math.random() * 3; // 1-3 秒的隨機持續時間
        const delay = Math.random() * 2; // 0-2 秒的隨機延遲
        const horizontalPosition = Math.random() * 100; // 隨機水平位置 (0-100%)

        flakeElement.style.left = `${horizontalPosition}%`;
        flakeElement.style.animationDuration = `${duration}s`;
        flakeElement.style.animationDelay = `${delay}s`;
    });
});
</script>

<template>
    <div class="honbaoflakes">
        <div
            v-for="(image, index) in flakes"
            :key="index"
            class="flake w-[72px] h-[72px]"
        >
            <img :src="image.url" alt="" />
        </div>
    </div>
</template>

<style scoped>
.honbaoflakes {
    position: fixed;
    top: -72px;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    pointer-events: none;
}

.flake {
    position: absolute;
    top: -72px;
    width: 72px;
    height: 72px;
    animation-name: fall;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
}

@keyframes fall {
    0% {
        transform: translateY(-72px) rotate(0deg);
    }
    100% {
        transform: translateY(100vh) rotate(360deg);
    }
}
</style>
