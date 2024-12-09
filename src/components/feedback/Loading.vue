<script setup>
import { ref, onMounted } from 'vue';

const loadingInAnimate = ref(false);

onMounted(() => {
    loadingInAnimate.value = true;
});
</script>

<template>
    <div
        class="w-full h-full fixed top-0 left-0 z-50 backdrop-blur-[5px] bg-[rgba(69,34,1,0.16)] flex justify-center items-center flex-col"
    >
        <div
            class="w-full h-[50%] flex justify-center items-center flex-row p-0]"
        >
            <Transition
                enter-active-class="animate__animated animate__rubberBand"
            >
                <img
                    v-show="loadingInAnimate"
                    src="@/assets/images/play-now/loading.png"
                    alt=""
                    class="loading"
                />
            </Transition>
        </div>
    </div>
</template>

<style scoped>
.loading {
    width: 200px;
    height: 200px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;

    animation: rubberBand infinite;
    animation-duration: 1s;
}

@keyframes rubberBand {
    from {
        transform: scale3d(1, 1, 1);
    }

    30% {
        transform: scale3d(1.25, 0.75, 1);
    }

    40% {
        transform: scale3d(0.75, 1.25, 1);
    }

    50% {
        transform: scale3d(1.15, 0.85, 1);
    }

    65% {
        transform: scale3d(0.95, 1.05, 1);
    }

    75% {
        transform: scale3d(1.05, 0.95, 1);
    }

    to {
        transform: scale3d(1, 1, 1);
    }
}
</style>
