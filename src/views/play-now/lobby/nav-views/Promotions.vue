<script setup>
import { ref, watch } from 'vue';
import promotionsListMock from '@mock/generator/promotionsListMock.js';

const props = defineProps({
    activeTabProp: Number
});

const activeTab = ref(props.activeTabProp);

watch(
    () => props.activeTabProp,
    (newVal) => {
        activeTab.value = newVal;
    }
);

const bulletinsData = [
    {
        title: '2024/5月商城例行性維護公告',
        content: `<h5>維護時間：</h5>
                    <p>2024/5/13(一)</p>
                    <p>
                        08:00 ~ 09:30
                        <br />
                    </p>
                    <h5>維護項目：</h5>
                    <p>＊MyCard序號儲值</p>
                    <p>＊MyCard免費扣抵</p>
                    <p>＊MyCard線上轉點</p>
                    <p>＊電信帳單</p>
                    <p>＊行動支付</p>
                    <p>＊轉帳</p>
                    <p>—————————</p>
                    <h5>維護時間：</h5>
                    <p>2024/5/27(一)</p>
                    <p>
                        08:00 ~ 09:30
                        <br />
                    </p>
                    <h5>維護項目：</h5>
                    <p>＊MyCard序號儲值</p>
                    <p>＊MyCard免費扣抵</p>
                    <p>＊MyCard線上轉點</p>
                    <p>＊電信帳單</p>
                    <p>＊行動支付</p>
                    <p>＊轉帳</p>`
    },
    {
        title: '針對近期冒用本公司名義、商標等事件之聲明',
        content: `<h5>本公司僅有唯一LINE官方綠盾認證的官方號</h5>
        <h5>＊無其他聯繫方式＊</h5>
        <p></p>
        <h5>請勿相信！！任何無官方綠盾認證的官方號和非官方號之LINE帳號</h5>
        <p></p>
        <p>
            近來發現不法人士冒用本公司名義、未經同意使用本公司商標，並寄發疑似詐騙或釣魚廣告。在此呼籲，若會員朋友、各方業界朋友如有收到前述不明資訊，請務必先行與本公司確認，聯繫LINE官方號
        </p>
        <p></p>
        <p></p>
        <p>
            請勿點擊來源不明的連結和添加任何不明人士之聯繫方式，避免受騙。
            本公司對於任何侵害本公司商譽及相關權利等行為，將蒐證後訴諸法律行動。
            特此聲明，如對本公司有任何疑問，請隨時聯繫LINE官方號
        </p>
`
    }
];

const selectedMenu = ref(0);
const selectMenu = (index) => {
    selectedMenu.value = index;
};
</script>

<template>
    <div class="max-w-[430px] w-full h-full content-wrapper">
        <div v-if="activeTab === 0" class="promotions content">
            <ul class="promotions-list">
                <li class="card" v-for="(item, index) in promotionsListMock">
                    <div class="img-wrapper">
                        <img :src="item.cover" alt="" />

                        <div class="mask"></div>
                        <h4 class="title">{{ item.title }}</h4>
                        <p class="time font-stretch-90">
                            2024-05-08 00:00:00 ~ 2024-06-28 00:00:00
                        </p>
                    </div>
                </li>
            </ul>
        </div>

        <div
            v-if="activeTab === 1"
            class="bulletin content flex justify-between items-start flex-row"
        >
            <div class="menu-left">
                <div
                    v-for="(item, index) in bulletinsData"
                    :key="index"
                    :class="{ active: index === selectedMenu }"
                    @click="selectMenu(index)"
                >
                    <div class="text">{{ item.title }}</div>
                </div>
            </div>
            <div class="content-right">
                <div
                    class="text"
                    v-html="bulletinsData[selectedMenu].content"
                ></div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.content-wrapper {
    height: 100%;
    padding: 24px 16px 80px 16px;
    overflow-y: auto;
    scrollbar-width: none;

    .promotions-list {
        width: 100%;
        height: auto;
        padding-top: 16px;

        .card {
            height: 196px;
            border-radius: 12px;
            box-shadow:
                0 4px 8px 0 rgba(69, 34, 1, 0.24),
                inset 0 -3px 0 0 #7f3f02;
            background-color: #452201;
            overflow: hidden;
            margin-bottom: 16px;

            .img-wrapper {
                width: 100%;
                height: auto;
                max-width: 468px;
                max-height: 234px;
                background-size: cover;
                background-position: center;
                background-repeat: no-repeat;
                position: relative;

                .mask {
                    content: '';
                    width: 100%;
                    height: 82px;
                    background-image: linear-gradient(
                        to bottom,
                        rgba(69, 34, 1, 0),
                        #452201
                    );
                    background-size: 100% 100%;
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    z-index: 0;
                }

                .title {
                    color: #fff8e4;
                    text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
                    padding: 0 12px 4px 12px;
                    margin: 0;
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    margin-bottom: -16px;
                }

                .time {
                    padding: 0 12px 4px;
                    font-size: 12px;
                    font-weight: 400;
                    color: #f4b63f;
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    margin-bottom: -28px;
                }
            }
        }
    }

    .bulletin {
        .menu-left {
            width: 35%;
            height: 100%;
            padding: 8px 8px 48px 8px;
            font-size: 12px;
            color: #452201;
            text-shadow: 1px 1px 0 #fff8e4;
            line-height: 18px;
            border-right: 1px solid rgba(205, 194, 162, 0.32);
            overflow-y: auto;

            div {
                padding: 8px;
                min-height: 48px;
                display: flex;
                justify-content: flex-start;
                align-items: center;
                flex-direction: row;
            }

            .active {
                color: #452201;
                font-weight: 800;
                font-stretch: 90%;
                background-color: rgba(69, 34, 1, 0.16);
                border-radius: 8px;
                -webkit-backdrop-filter: blur(2px);
                backdrop-filter: blur(2px);
                box-shadow:
                    3px 8px 16px 0 rgba(255, 248, 228, 0.16),
                    1px 1px 2px 0 rgba(255, 248, 228, 0.32),
                    inset 1px 2px 4px 0 rgba(69, 34, 1, 0.24);
            }
        }

        .content-right {
            width: 65%;
            height: 100%;
            padding: 16px 16px 48px 16px;
            overflow-y: auto;
            text-align: left;

            .text {
                font-size: 16px;
                color: #452201;
                text-shadow: 1px 1px 0 #fff8e4;

                h5 {
                    font-size: 14px;
                    color: #fb5723;
                    margin-top: 0px;
                    margin-bottom: 0px;
                }

                p {
                    margin-bottom: 4px;
                    min-height: 4px;
                    word-break: break-word;
                }
            }
        }
    }
}
</style>
