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
    <div :class="`background flex flex-row h-[100px] text-[13px] ${activeBox}`">
        <div class="w-[80px] place-content-center">
            <img :src="props.image" class="w-full p-0 pr-3" />
        </div>
        <div class="flex-4">
            <ul
                class="h-full flex flex-col flex-wrap justify-start items-start"
            >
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
    </div>
</template>
<style scoped>
.active {
    box-shadow: inset 0 0 10px 0 #fff;
}
.background {
    background-image: linear-gradient(to top, #4d3754, #563d5d);
    border: #fff 1px solid;
    color: #fff;
    padding: 10px;
    border-radius: 10px;
}
ul {
    li {
        margin-right: 4px;
        span {
            color: #f4b63f;
        }
    }
}
</style>
