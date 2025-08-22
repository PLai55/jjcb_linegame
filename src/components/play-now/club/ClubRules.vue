<script setup>
import Divider from '@/components/play-now/Divider.vue';
</script>

<template>
    <div
        class="-translate-y-6 flex flex-col text-xs font-bold px-4 pb-10 h-80dvh overflow-y-auto club-rules-list"
    >
        <Divider
            :text="'加入公會'"
            :style="{ marginTop: '10px' }"
            :isNewStyleTitle="true"
        />
        <ul class="list-decimal text-left text-[#333333] text-xs px-8 mb-4">
            <li>若是透過公會邀請連結進入遊戲，便會直接申請加入該公會</li>
            <li>未透過邀請的新玩家進入遊戲需自行填寫公會推薦碼來申請</li>
            <li>若有變更公會的需求，請洽公會長或客服進行詢問</li>
        </ul>

        <Divider
            :text="'副會長'"
            :style="{ marginTop: '10px' }"
            :isNewStyleTitle="true"
        />
        <ul class="list-decimal text-left text-[#333333] px-8 mb-4">
            <li>公會長可以指派一名副會長</li>
            <li>副會長擁有協助審核申請入會玩家權限</li>
        </ul>
        <Divider
            :text="'公會金庫'"
            :style="{ marginTop: '10px' }"
            :isNewStyleTitle="true"
        />
        <div class="text-left flex flex-col gap-y-1 px-2">
            <div class="text-[#7D523D] pl-2">玩家捐獻：</div>
            <ul class="list-decimal text-[#333333] text-left pl-6">
                <li>公會會員可以自由捐獻指定金幣到「公會金庫」中</li>
                <li>藉由捐獻來拉近與公會、公會長之間的凝聚力</li>
            </ul>
            <div class="text-[#7D523D] pl-2">領取與分配：</div>
            <ul class="list-decimal text-[#333333] text-left pl-6 mb-2">
                <li>公會會長可以自由領取「公會金庫」中的金幣</li>
                <li>也能分配給「指定會員」金幣</li>
            </ul>
            <div class="bg-[#C1AB9C] rounded-[10px] px-2 py-2">
                <div class="text-[##333333]">備註</div>
                <ul class="list-decimal text-left text-[#333333] px-4 ]">
                    <li>公會金庫內的金幣 等同於 遊戲金幣</li>
                </ul>
            </div>
        </div>
    </div>
</template>

<style scoped>
.club-rules-list {
    /* 隱藏滾動條但保持滾動功能 */
    scrollbar-width: none;
    /* Firefox */
    -ms-overflow-style: none;

    /* IE and Edge */
    &::-webkit-scrollbar {
        display: none;
        /* Chrome, Safari and Opera */
    }
    max-height: calc(100vh - 180px);
}
</style>
