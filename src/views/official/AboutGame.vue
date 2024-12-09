<script setup>
// import allGameListMock from '@mock/generator/allGameListMock';

// console.log(allGameListMock);
</script>

<template>
    <div class="w-full h-full text-left">
        <div>
            <p class="deco-en">Games</p>
            <h1 class="title mt-[-80px]">精選遊戲</h1>
        </div>

        <div class="w-full flex justify-center items-center flex-row py-[24px]">
            <div class="w-[60%] pr-[10%]">
                <h2 class="sub-title relative z-10">老虎機</h2>
                <h6 class="mt-[24px]">體驗以小博大、一夜暴富的刺激快感</h6>
                <p class="mt-[24px]">
                    老虎機 (Slot Machine)
                    是全世界最風靡的博奕遊戲，能愛上老虎機的玩家都是喜歡它的獨特性玩法、不斷推出新的遊戲風格、多變化的細節玩法。尤其在拉斯維加斯賭城、澳門賭城等，老虎機機台更是天天都有玩家上前光顧，各個摩拳擦掌準備以小博大、一夜暴富。
                </p>
            </div>
            <div class="w-[40%] pl-[24px]">
                <img
                    src="@/assets/images/official/pineapple-about.png"
                    alt=""
                />
            </div>
        </div>

        <div class="w-full flex justify-center items-center flex-row py-[24px]">
            <div class="w-[40%] pr-[24px]">
                <img
                    src="@/assets/images/official/game-girl-about.png"
                    alt=""
                />
            </div>

            <div class="w-[60%] pl-[10%]">
                <h2 class="sub-title relative z-10">棋牌、街機</h2>
                <h6 class="mt-[24px]">感受簡單好上手、最在地的娛樂體驗</h6>
                <p class="mt-[24px]">
                    棋牌遊戲是現今娛樂城平台遊戲的大宗，常見的德州撲克、21點、鬥地主等，都屬於棋牌遊戲的範疇，也因為多數棋牌遊戲都是日常生活中較常接觸的牌類遊戲，故棋牌遊戲一直是娛樂城最多玩家遊玩的類別。
                </p>
            </div>
        </div>
    </div>
</template>

<style scoped>
.deco-en {
    /* position: absolute; */
    /* left: 0;
    bottom: 10%; */
    z-index: -1;
    font-size: 120px;
    font-weight: 800;
    font-stretch: 90%;
    -webkit-text-stroke: 1.6px #fbc323;
    -webkit-text-fill-color: transparent;
}

.title:after {
    content: '';
    width: 88px;
    height: 4px;
    background-color: #fbc323;
    display: inline-block;
    margin-left: 16px;
}

.sub-title:before {
    content: '';
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 72px 0 0 120px;
    border-color: transparent transparent transparent #fbc323;
    left: 0;
    bottom: 0;
    z-index: -1;
    position: absolute;
}
</style>
