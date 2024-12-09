<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
    <footer
        class="w-full min-h-[150px] fixed bottom-0 left-0 bg-[#bb000f] text-white text-center"
    >
        <div class="flex justify-center items-center w-full h-20 my-1">
            <div
                className="btn-go-game w-[240px] h-[64px] text-[25px] font-medium px-[4px] py-[4px] bg-[#fafafa] flex justify-center items-center rounded-[100px]"
            >
                <RouterLink
                    to="/login"
                    class="bg-img w-full h-full text-[#fff8e4] flex justify-center items-center rounded-[100px]"
                >
                    進入遊戲GO!
                </RouterLink>
            </div>
        </div>
        <div
            class="flex justify-between items-center px-4 text-center relative mx-auto w-fit"
        >
            <p class="text-sm text-[#fff8e4] mr-[16px]">
                Copyright © 2024 ALL RIGHTS RESERVED 九爺有限公司 版權所有
            </p>
            <div class="w-12 shrink-0">
                <img src="@/assets/images/18.jpg" alt="level" />
            </div>
        </div>
    </footer>
</template>

<style scoped>
.header-bg {
    background-image: url('@/assets/images/home/header.png');
}

.btn-go-game {
    margin: 0 1%;
    text-decoration: none;
    text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
    box-shadow:
        0 8px 16px 0 rgb(251 87 35 / 48%),
        inset -2px -4px 2px 0 rgb(251 141 35 / 72%),
        inset 0 2px 1px 0 rgb(255 253 247 / 48%);

    .bg-img {
        background-image: linear-gradient(110deg, #00dda4, #03a57b);
        text-shadow: 1px 1px 0 rgb(69 34 1 / 48%);
        box-shadow:
            0 8px 16px 0 rgb(3 165 123 / 48%),
            inset -2px -4px 2px 0 rgb(0 221 164 / 72%),
            inset 0 2px 1px 0 rgb(255 253 247 / 48%);
    }
}
</style>
