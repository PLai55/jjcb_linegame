<script setup></script>

<template>
    <div
        class="-translate-y-6 flex flex-col text-xs font-bold gap-y-4 px-4 pb-10 h-80dvh overflow-y-auto"
    >
        <div class="gradient-divider-text py-2">
            <span
                class="text-white bg-[#B07F61] py-2 px-6 rounded-full inset-shadow-custom"
            >
                加入公會
            </span>
        </div>
        <ul class="list-decimal text-left text-[#EBE5D4] text-xs pl-4">
            <li>若是透過公會邀請連結進入遊戲，便會直接申請加入該公會</li>
            <li>未透過邀請的新玩家進入遊戲需自行填寫公會推薦碼來申請</li>
            <li>若有變更公會的需求，請洽公會長或客服進行詢問</li>
        </ul>

        <div class="gradient-divider-text py-2">
            <span
                class="text-white bg-[#B07F61] py-2 px-6 rounded-full inset-shadow-custom"
            >
                副會長
            </span>
        </div>
        <ul class="list-decimal text-left text-[#EBE5D4] pl-4">
            <li>公會長可以指派一名副會長</li>
            <li>副會長擁有協助審核申請入會玩家權限</li>
        </ul>
        <div class="gradient-divider-text py-2">
            <span
                class="text-white bg-[#B07F61] px-4 py-2 rounded-full inset-shadow-custom"
            >
                公會金庫
            </span>
        </div>
        <div class="text-left flex flex-col gap-y-1">
            <div class="text-[#00B682]">玩家捐獻：</div>
            <ul class="list-decimal text-[#EBE5D4] text-left pl-4">
                <li>公會會員可以自由捐獻指定金幣到「公會金庫」中</li>
                <li>藉由捐獻來拉近與公會、公會長之間的凝聚力</li>
            </ul>
            <div class="text-[#00B682]">領取與分配：</div>
            <ul class="list-decimal text-[#EBE5D4] text-left pl-4">
                <li>公會會長可以自由領取「公會金庫」中的金幣</li>
                <li>也能分配給「指定會員」金幣</li>
            </ul>
            <div class="bg-[#C1AB9C] rounded p-1">
                <div class="text-[#FFF8E2]">備註</div>
                <ul class="list-decimal text-left text-[#EBE5D4] pl-4 ]">
                    <li>公會金庫內的金幣 等同於 遊戲金幣</li>
                </ul>
            </div>
        </div>
    </div>
</template>

<style scoped>
.gradient-divider-text {
    position: relative;
    z-index: 5;
}
.gradient-divider-text::after {
    content: '';
    width: 100%;
    height: 1px;
    background-image: linear-gradient(
        to right,
        rgba(255, 255, 255, 0),
        #bc805d,
        rgba(255, 255, 255, 0)
    );
    display: block;
    position: absolute;
    top: 50%;
    z-index: -4;
}
.inset-shadow-custom {
    box-shadow:
        inset 2px 2px 1px 0 rgba(255, 255, 255, 0.247),
        inset -2px -2px 1px 0 #68343f;
}
</style>
