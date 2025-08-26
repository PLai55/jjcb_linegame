<script setup>
import vip0 from '@/assets/images/play-now/vip/vip-00.webp';
import vip1 from '@/assets/images/play-now/vip/vip-01.webp';
import vip2 from '@/assets/images/play-now/vip/vip-02.webp';
import vip3 from '@/assets/images/play-now/vip/vip-03.webp';
import vip4 from '@/assets/images/play-now/vip/vip-04.webp';
import vip5 from '@/assets/images/play-now/vip/vip-05.webp';
import vip6 from '@/assets/images/play-now/vip/vip-06.webp';
import Divider from '@/components/play-now/Divider.vue';
import { formatWithCommas } from '@/utils/common';
import VipinfoElement from './VipInfoElement.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const { officialProfile } = useUserInfoStore();

const currentVipLevel = officialProfile.vip;

const props = defineProps({
    activeTabProp: Number
});

const emit = defineEmits(['openPopupMidair', 'close']);

const questions = [
    {
        title: 'Q1、如何獲得VIP點數?',
        content: [
            '1、儲值取得：儲值1NT即贈1點VIP點數。'
            /** buglist #190 */
            // '2、押分取得：累積押滿1萬寶幣，即獲得1點VIP點數',
            // '3、累積押注不包含棋牌遊戲、真人視訊遊戲。'
        ]
    },
    {
        title: 'Q2、VIP等級有期限嗎?',
        content: ['1、VIP0~2為永久。', '2、VIP3以上升級後會保留至次月月底。']
    },
    {
        title: 'Q3、VIP升級後有何好處?',
        content: ['1、可選擇的遊戲選項更多。']
    },
    {
        title: 'Q4、VIP升級後有何好處?',
        content: ['1. 當幸運幣餘額不足時，VIP用戶可享領取豐厚幸運幣的專屬福利']
    }
];

const vipElements = [
    {
        image: vip0,
        requireAmount: '–', // VIP 點數
        vipCoin: formatWithCommas(50000, 0), // 發財金
        giftAmount: '–', // 贈禮額度
        giftServiceFee: '–', // 贈禮服務費
        openGame: '體驗', // 開啟遊戲
        memberPeriod: '永久', // 會員期限
        messageFunction: false // 私訊功能
    },
    {
        image: vip1,
        requireAmount: '綁定手機',
        vipCoin: formatWithCommas(100000, 0),
        giftAmount: '–/僅限收禮',
        giftServiceFee: '–',
        openGame: '體驗',
        memberPeriod: '永久',
        messageFunction: false
    },
    {
        image: vip2,
        requireAmount: '首儲',
        vipCoin: formatWithCommas(150000, 0),
        giftAmount: '10萬',
        giftServiceFee: '2%',
        openGame: '所有遊戲',
        memberPeriod: '永久',
        messageFunction: true
    },
    {
        image: vip3,
        requireAmount: formatWithCommas(1000, 0),
        vipCoin: formatWithCommas(200000, 0),
        giftAmount: '50萬',
        giftServiceFee: '2%',
        openGame: '所有遊戲',
        memberPeriod: '二個月',
        messageFunction: true
    },
    {
        image: vip4,
        requireAmount: formatWithCommas(5000, 0),
        vipCoin: formatWithCommas(300000, 0),
        giftAmount: '200萬',
        giftServiceFee: '1.5%',
        openGame: '所有遊戲',
        memberPeriod: '二個月',
        messageFunction: true
    },
    {
        image: vip5,
        requireAmount: formatWithCommas(10000, 0),
        vipCoin: formatWithCommas(500000, 0),
        giftAmount: '無上限',
        giftServiceFee: '1.5%',
        openGame: '所有遊戲',
        memberPeriod: '二個月',
        messageFunction: true
    },
    {
        image: vip6,
        requireAmount: formatWithCommas(30000, 0),
        vipCoin: formatWithCommas(1000000, 0),
        giftAmount: '無上限',
        giftServiceFee: '1%',
        openGame: '所有遊戲',
        memberPeriod: '二個月',
        messageFunction: true
    }
];
</script>
<template>
    <!-- VIP資訊 -->
    <Divider
        :text="'VIP說明'"
        :style="{ marginTop: '10px' }"
        :isNewStyleTitle="true"
    />
    <div class="info px-5 text-[13px]">
        <div
            v-for="(question, index) in questions"
            :key="index"
            class="qa-item"
        >
            <span>{{ question.title }}</span>
            <ul>
                <li v-for="(content, index) in question.content" :key="index">
                    {{ content }}
                </li>
            </ul>
        </div>
    </div>
    <Divider :text="'VIP等級禮遇'" :isNewStyleTitle="true" />
    <div class="flex flex-col gap-3 px-2 overflow-x-auto">
        <VipinfoElement
            v-for="(vipElement, index) in vipElements"
            :active="index === currentVipLevel"
            :image="vipElement.image"
            :require-amount="vipElement.requireAmount"
            :vip-coin="vipElement.vipCoin"
            :gift-amount="vipElement.giftAmount"
            :gift-service-fee="vipElement.giftServiceFee"
            :open-game="vipElement.openGame"
            :member-period="vipElement.memberPeriod"
            :message-function="vipElement.messageFunction"
        />
    </div>
</template>

<style scoped>
.info {
    color: #333333;
    text-align: left;
    span {
        color: #7d523d;
        font-weight: 700;
    }
}

.qa-item {
    margin-bottom: 1em;
}
</style>
