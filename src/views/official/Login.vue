<script setup>
import DividerMini from '@/components/visuals/DividerMini';
</script>

<template>
    <div class="w-full h-full">
        <h1 class="title mb-[24px]">註冊/登入</h1>
        <DividerMini />
        <h2 class="mt-[80px] mb-[32px]">即刻體驗零秒開台！大獎紅包領不完！</h2>

        <div
            class="w-full h-auto flex justify-center items-center flex-col text-center pb-[40px]"
        >
            <p>使用手機掃描QRCode開啟金金財寶遊戲大廳！</p>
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
</style>
