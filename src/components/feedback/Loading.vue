<script setup>
import { onMounted, ref } from 'vue';

const loadingInAnimate = ref(false);

onMounted(() => {
    loadingInAnimate.value = true;
});
</script>

<template>
    <div
        class="w-full h-full fixed top-0 left-0 z-50 backdrop-blur-[5px] bg-[#0000007f] flex justify-center items-center flex-col"
    >
        <div
            class="w-full h-[50%] flex justify-center items-center flex-row p-0]"
        >
            <img
                v-show="loadingInAnimate"
                src="@/assets/images/play-now/loading.webp"
                alt=""
                class="loading"
            />
        </div>
    </div>
</template>

<style scoped>
.loading {
    width: 100px;
    height: 100px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;

    animation: rotate infinite;
    animation-timing-function: steps(12, jump-end);
    animation-duration: 1s;
}

@keyframes rotate {
    0% {
        transform: rotate(0deg);
    }
    100% {
        transform: rotate(360deg);
    }
}
</style>
