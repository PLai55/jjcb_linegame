<script setup>
import { ref } from 'vue';
import VipinfoElement from './vipInfo/vipinfo-element.vue';
import Divider from './charge/components/Divider.vue';
import vip0 from '@/assets/images/play-now/vip/vip-00.png';
import vip1 from '@/assets/images/play-now/vip/vip-01.png';
import vip2 from '@/assets/images/play-now/vip/vip-02.png';
import vip3 from '@/assets/images/play-now/vip/vip-03.png';
import vip4 from '@/assets/images/play-now/vip/vip-04.png';
import vip5 from '@/assets/images/play-now/vip/vip-05.png';
import vip6 from '@/assets/images/play-now/vip/vip-06.png';

const activeIndex = ref(0);

const vipElements = [
    {
        image: vip0,
        requireAmount: '----',
        vipCoin: 100,
        giftAmount: '----',
        giftServiceFee: '----',
        openGame: '',
        memberPeriod: '永久',
        messageFunction: false
    },
    {
        image: vip1,
        requireAmount: '首儲',
        vipCoin: 300,
        giftAmount: '10萬',
        giftServiceFee: 2,
        openGame: '',
        memberPeriod: '永久',
        messageFunction: true
    },
    {
        image: vip2,
        requireAmount: 600,
        vipCoin: 600,
        giftAmount: '50萬',
        giftServiceFee: 2,
        openGame: '',
        memberPeriod: '永久',
        messageFunction: true
    },
    {
        image: vip3,
        requireAmount: 1200,
        vipCoin: 1200,
        giftAmount: '200萬',
        giftServiceFee: 2,
        openGame: '',
        memberPeriod: '二個月',
        messageFunction: true
    },
    {
        image: vip4,
        requireAmount: 2400,
        vipCoin: 2400,
        giftAmount: '200萬',
        giftServiceFee: 2,
        openGame: '',
        memberPeriod: '二個月',
        messageFunction: true
    },
    {
        image: vip5,
        requireAmount: 4800,
        vipCoin: 4800,
        giftAmount: 1600000,
        giftServiceFee: 2,
        openGame: '',
        memberPeriod: '二個月',
        giftAmount: '200萬',
        messageFunction: true
    },
    {
        image: vip6,
        requireAmount: 9600,
        vipCoin: 9600,
        giftAmount: 3200000,
        giftServiceFee: 2,
        openGame: '',
        memberPeriod: '二個月',
        giftAmount: '200萬',
        messageFunction: true
    }
];
</script>
<template>
    <!-- VIP資訊 -->
    <Divider :text="'VIP說明'" :style="{ marginTop: '10px' }" />
    <div class="info px-5 text-[13px]">
        <div class="qa-item">
            <span>Q1、如何獲得VIP點數?</span>
            <ul>
                <li>1、儲值取得：儲值1NT即贈1點VIP點數。</li>
                <li>2、押分取得：累積押滿1萬寶幣，即獲得1點VIP點數</li>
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
            <span>Q3、VIP等級有什麼禮遇?</span>
            <ul>
                <li>1、可選擇的遊戲選項更多。</li>
            </ul>
        </div>
    </div>
    <Divider :text="'VIP等級禮遇'" />
    <div class="flex flex-col gap-4 px-3">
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
