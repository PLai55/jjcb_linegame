<script setup>
import { Lock } from 'lucide-vue-next';
// import ShowJackpot from '@/components/data-display/ShowJackpot';
</script>

<template>
    <div class="wrapper w-full h-full relative">
        <img
            src="@/assets/images/play-now/band-aid-game-01.png"
            alt=""
            class="w-full h-full"
        />
        <!-- 
        <div class="jackpot absolute top-[-6px] right-0 w-[108px] h-[26px] mr-[32px]">
            <ShowJackpot :class="`w-[108px] h-[26px]`" :count="19674500" />
        </div> -->

        <div
            class="show-lock absolute bottom-0 right-0 w-[56px] h-[20px] backdrop-blur-[2px]"
        >
            VIP 3
            <Lock width="12" height="12" class="ml-[2px]" />
        </div>
    </div>
</template>

<style scoped>
.wrapper {
    height: 75px;
    margin: 16px auto;
    max-width: 520px;
    border-radius: 9vh;

    .show-lock {
        background-image: linear-gradient(to bottom, #fbc323, #fde397);
        background-size: 100% 100%;
        border-radius: 100px;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: row;
        font-size: 12px;
        line-height: 20px;
        color: #452201;
        text-shadow: 1px 1px 0 #fff8e4;
    }
}
</style>
