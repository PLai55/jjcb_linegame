<script setup></script>

<template>
    <div
        class="copyright w-full flex justify-around items-center flex-row mb-[32px] pb-[24px]"
    >
        <div class="w-[30%] flex justify-start items-center flex-col px-[24px]">
            <p>Copyright © 2024 All right reserved 九爺有限公司 版權所有</p>
        </div>
        <div
            class="w-[10%] flex justify-start items-center flex-col px-[24px] divider-left"
        >
            <!-- <a href="directions">權益說明</a> -->
            <p>權益說明</p>
        </div>
        <div
            class="w-[10%] flex justify-start items-center flex-col px-[24px] divider-left"
        >
            <p>服務條款</p>
        </div>
        <div
            class="w-[10%] flex justify-start items-center flex-col px-[24px] divider-left"
        >
            <p>隱私條款</p>
        </div>
        <div
            class="w-[10%] flex justify-start items-center flex-col px-[24px] divider-left"
        >
            <p>遊戲規章</p>
        </div>
        <div
            class="w-[10%] flex justify-start items-center flex-col px-[24px] divider-left"
        >
            <p>停權列表</p>
        </div>
        <div class="w-[20%] flex justify-end items-center flex-col px-[24px]">
            <img
                src="@/assets/images/18.jpg"
                alt=""
                class="w-[64px] h-[64px]"
            />
        </div>
    </div>
</template>

<style scoped>
.copyright {
    p {
        font-size: 12px;
        color: #fff8e4;
        text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
        line-height: 24px;
        word-break: break-word;
        white-space: break-spaces;
    }

    a {
        font-size: 12px;
        color: #fafafa;
        text-decoration: none;
    }
}
</style>
