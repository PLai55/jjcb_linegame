<script setup>
import { Settings } from 'lucide-vue-next';
import { MessageCircle } from 'lucide-vue-next';
import { Facebook } from 'lucide-vue-next';
import { ContactRound } from 'lucide-vue-next';

const aboutUsItems = [
    {
        name: '維護時間',
        info: '每週四 09:30-12:00',
        icon: Settings
    },
    {
        name: '官方LINE@',
        info: '@pineapple >',
        icon: MessageCircle
    },
    {
        name: 'Facebook',
        info: '嘿鳳梨粉絲團',
        icon: Facebook
    },
    {
        name: '客服服務時間',
        info: '09:00-24:00',
        icon: ContactRound
    }
];

const handleClick = () => {
    console.log('handle');
};
</script>

<template>
    <div
        class="about-us-mobile w-full flex justify-center items-center flex-col mb-[32px] pb-[24px] divider-bottom relative text-left"
    >
        <div v-for="(item, index) in aboutUsItems" :key="index" class="item">
            <div class="icon">
                <component :is="item.icon" class="text-[#ffffff]" />
            </div>
            <div>
                <div class="item-name">{{ item.name }}</div>
                <div class="infotxt">
                    <p>{{ item.info }}</p>
                </div>
            </div>
        </div>
    </div>
    <div
        class="about-us-desktop w-full flex justify-around items-center flex-row mb-[32px] pb-[24px] divider-bottom"
    >
        <div v-for="(item, index) in aboutUsItems" :key="index" class="item">
            <div class="icon">
                <component :is="item.icon" class="text-[#ffffff]" />
            </div>
            <div>
                <div class="item-name">{{ item.name }}</div>
                <div class="infotxt">
                    <p>{{ item.info }}</p>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.item {
    width: 25%;

    display: flex;
    justify-content: flex-start;
    align-items: center;
    flex-direction: row;
    margin-bottom: 8px;
    text-align: left;

    .item-name {
        font-size: 14px;
        color: #fbc323;
        font-weight: 800;
        font-stretch: 90%;
        text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
    }

    .icon {
        width: 40px;
        height: 40px;
        background-color: rgba(178, 187, 196, 0.32);
        border-radius: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: row;
        margin-right: 8px;
    }

    .infotxt {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        flex-direction: row;
        line-height: 18px;

        p {
            font-size: 15px;
            color: #fff8e4;
            text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
        }
    }
}

.about-us-mobile {
    display: none;
    .item {
        width: 280px;
        margin-top: 24px;
    }
}

.about-us-desktop {
    display: flex;
}

/* 最小桌機以上 */
@media only screen and (min-width: 1280px) {
    .about-us-mobile {
        display: none;
    }

    .about-us-desktop {
        display: flex;
    }
}

/* 最小桌機以下 */
@media only screen and (min-width: 992px) and (max-width: 1279px) {
    .about-us-mobile {
        display: none;
    }

    .about-us-desktop {
        display: flex;
    }
}

/* 平板以下 */
@media only screen and (max-width: 991px) {
    .about-us-mobile {
        display: flex;
    }

    .about-us-desktop {
        display: none;
    }
}

/* 平板 */
@media only screen and (min-width: 768px) and (max-width: 991px) {
}

/* 平板 landscape */
@media only screen and (min-width: 768px) and (orientation: landscape) {
}

/* 手機以下 */
@media only screen and (max-width: 480px) {
}
</style>
