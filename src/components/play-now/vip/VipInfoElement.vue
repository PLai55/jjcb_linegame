<script setup>
import { computed } from 'vue';

const props = defineProps({
    image: String,
    requireAmount: String,
    vipCoin: String,
    giftAmount: String,
    giftServiceFee: String,
    openGame: String,
    memberPeriod: String,
    messageFunction: Boolean,
    active: Boolean
});

const activeBox = computed(() => {
    return props.active ? 'active' : '';
});
</script>
<template>
    <div
        class="background overflow-x-auto px-4 py-2 flex gap-1 text-white border-whit\ rounded-lg h-[100px] text-[13px]"
        :class="activeBox"
    >
        <div class="sticky left-0 max-w-16 place-content-center">
            <img :src="props.image" class="w-full p-0 pr-3" />
        </div>
        <ul class="h-full flex flex-col flex-wrap justify-start items-start">
            <li>
                VIP點數：
                <span>{{ props.requireAmount }}</span>
            </li>
            <li>
                發財金：
                <span>{{ props.vipCoin }}</span>
            </li>
            <li>
                贈禮額度：
                <span>{{ props.giftAmount }}</span>
            </li>
            <li>
                贈禮服務費：
                <span>{{ props.giftServiceFee }}</span>
            </li>
            <li>
                開放遊戲：
                <span>{{ props.openGame }}</span>
            </li>
            <li>
                會員期限：
                <span>{{ props.memberPeriod }}</span>
            </li>
            <li>
                私訊功能：
                <span>{{ props.messageFunction ? '可' : '不可' }}</span>
            </li>
        </ul>
    </div>
</template>
<style scoped>
.active {
    box-shadow: inset 0 0 10px 0 #fb9f7e;
}
.background {
    background-color: white;
    border: 1px solid #b37d66;
}
ul {
    li {
        color: #333333;
        margin-right: 20px;
        span {
            color: #fb9f7e;
            font-weight: 900;
        }
    }
}
</style>
