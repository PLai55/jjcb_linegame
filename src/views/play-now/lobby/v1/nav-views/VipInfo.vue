<script setup>
import { ref } from 'vue';
import VipinfoElement from './VipInfoElement.vue';
import Divider from './Divider.vue';
import vip0 from '@/assets/images/play-now/vip/vip-00.png';
import vip1 from '@/assets/images/play-now/vip/vip-01.png';
import vip2 from '@/assets/images/play-now/vip/vip-02.png';
import vip3 from '@/assets/images/play-now/vip/vip-03.png';
import vip4 from '@/assets/images/play-now/vip/vip-04.png';
import vip5 from '@/assets/images/play-now/vip/vip-05.png';
import vip6 from '@/assets/images/play-now/vip/vip-06.png';

const activeIndex = ref(0);

// 處理千分號的函數
const formatNumber = (num) => {
    if (typeof num !== 'number' || isNaN(num)) {
        console.warn('formatNumber received invalid number:', num);
        console.trace(); // 這會顯示調用堆疊
        return '0';
    }
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

const questions = [
    {
        title: 'Q1、如何獲得VIP點數?',
        content: [
            '1、儲值取得：儲值1NT即贈1點VIP點數。',
            '2、押分取得：累積押滿1萬寶幣，即獲得1點VIP點數',
            '3、累積押注不包含棋牌遊戲、真人視訊遊戲。'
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
        vipCoin: formatNumber(50000), // 發財金
        giftAmount: '–', // 贈禮額度
        giftServiceFee: '–', // 贈禮服務費
        openGame: '體驗', // 開啟遊戲
        memberPeriod: '永久', // 會員期限
        messageFunction: false // 私訊功能
    },
    {
        image: vip1,
        requireAmount: '綁定手機',
        vipCoin: formatNumber(100000),
        giftAmount: '–/僅限收禮',
        giftServiceFee: '–',
        openGame: '體驗',
        memberPeriod: '永久',
        messageFunction: false
    },
    {
        image: vip2,
        requireAmount: '首儲',
        vipCoin: formatNumber(150000),
        giftAmount: '10萬',
        giftServiceFee: '2%',
        openGame: '所有遊戲',
        memberPeriod: '永久',
        messageFunction: true
    },
    {
        image: vip3,
        requireAmount: formatNumber(1000),
        vipCoin: formatNumber(200000),
        giftAmount: '50萬',
        giftServiceFee: '2%',
        openGame: '所有遊戲',
        memberPeriod: '二個月',
        messageFunction: true
    },
    {
        image: vip4,
        requireAmount: formatNumber(5000),
        vipCoin: formatNumber(300000),
        giftAmount: '200萬',
        giftServiceFee: '1.5%',
        openGame: '所有遊戲',
        memberPeriod: '二個月',
        messageFunction: true
    },
    {
        image: vip5,
        requireAmount: formatNumber(10000),
        vipCoin: formatNumber(5000000),
        giftAmount: '無上限',
        giftServiceFee: '1.5%',
        openGame: '所有遊戲',
        memberPeriod: '二個月',
        messageFunction: true
    },
    {
        image: vip6,
        requireAmount: formatNumber(30000),
        vipCoin: formatNumber(1000000),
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
    <Divider :text="'VIP說明'" :style="{ marginTop: '10px' }" />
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
        <!-- <div class="qa-item">
            <span>Q1、如何獲得VIP點數?</span>
            <ul>
                <li>1、儲值取得：儲值1NT即贈1點VIP點數。</li>
                <li>2、押分取得：累積押滿1萬寶幣，即獲得1點VIP點數</li>
                <li>3、累積押注不包含棋牌遊戲、真人視訊遊戲。</li>
            </ul>
        </div>
        <div class="qa-item">
            <span>Q2、VIP等級有期限嗎?</span>
            <ul>
                <li>1、VIP0~2為永久。</li>
                <li>2、VIP3以上升級後會保留至次月月底。</li>
            </ul>
        </div>
        <div class="qa-item">
            <span>Q3、VIP升級後有何好處?</span>
            <ul>
                <li>1、可選擇的遊戲選項更多。</li>
            </ul>
        </div> -->
    </div>
    <Divider :text="'VIP等級禮遇'" />
    <div class="flex flex-col gap-3 px-0 overflow-x-auto">
        <VipinfoElement
            v-for="(vipElement, index) in vipElements"
            :active="index === activeIndex"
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
    color: #fff5d7;
    text-align: left;
    span {
        color: #8ceeb3;
    }
}

.qa-item {
    margin-bottom: 1em;
}
</style>
