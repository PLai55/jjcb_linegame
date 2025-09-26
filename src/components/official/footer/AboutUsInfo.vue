<script setup>
import {
    Facebook,
    Instagram,
    Mail,
    MessageCircle,
    Settings
} from 'lucide-vue-next';

const aboutUsItems = [
    {
        name: '維護時間',
        info: '每週二 10:00~12:00',
        icon: Settings
    },
    {
        name: '客服信箱',
        info: 'CS@9453vip.com',
        icon: Mail,
        link: 'mailto:CS@9453VIP.com',
        note: '歡迎來信洽談合作需求'
    },
    {
        name: '官方LINE@',
        info: '@9453vip >',
        icon: MessageCircle,
        link: 'https://lin.ee/kotW071'
    },
    {
        name: 'Facebook',
        info: '金金財寶粉絲團 >',
        icon: Facebook,
        link: 'https://www.facebook.com/goldent9453/'
    },
    {
        name: 'Instagram',
        info: '金金財寶粉絲團 >',
        icon: Instagram,
        link: 'https://www.instagram.com/goldent9453/'
    }
];
</script>

<template>
    <!-- <div
        class="flex lg:hidden justify-center items-center flex-col relative text-left gap-y-6 py-8"
    >
        <div
            v-for="(item, index) in aboutUsItems"
            :key="index"
            class="w-full justify-center flex items-center gap-x-2"
        >
            <div class="p-2 rounded-full bg-gray-300/30">
                <component :is="item.icon" :size="24" class="text-white" />
            </div>
            <div v-if="item.link" class="flex-1 text-sm">
                <a :href="item.link" target="_blank">
                    <span class="text-customRed">{{ item.name }}</span>
                    <span>
                        <p>{{ item.info }}</p>
                    </span>
                </a>
                <span v-if="item.note" class="text-purple-900">
                    {{ item.note }}
                </span>
            </div>
            <div v-else class="flex-1 text-sm">
                <span class="text-customRed">{{ item.name }}</span>
                <span>
                    <p>{{ item.info }}</p>
                </span>
            </div>
        </div>
    </div> -->
    <div
        class="w-full flex flex-col lg:justify-between lg:flex-row py-9 justify-center align-center"
    >
        <div
            v-for="(item, index) in aboutUsItems"
            :key="index"
            class="item gap-x-2"
        >
            <div class="h-fit p-2 rounded-full bg-softPurple">
                <component
                    :is="item.icon"
                    :size="24"
                    class="text-bluishPurple"
                />
            </div>
            <div class="w-[70%] text-start">
                <a :href="item.link" target="_blank" class="">
                    <span
                        class="text-customRed text-lg font-semibold font-stretch-90"
                    >
                        {{ item.name }}
                    </span>
                    <span>
                        <p class="text-wine-500">{{ item.info }}</p>
                    </span>
                </a>
                <span v-if="item.note" class="text-purple-900">
                    {{ item.note }}
                </span>
            </div>

            <!-- <div v-else>
                <span
                    class="text-customRed text-lg font-semibold font-stretch-90"
                >
                    {{ item.name }}
                </span>
                <span>
                    <p class="text-wine-500">{{ item.info }}</p>
                </span>
            </div> -->
        </div>
    </div>
</template>

<style scoped>
.item {
    margin: 0 auto;
    width: 250px;
    display: flex;
    justify-content: center;
    margin-bottom: 15px;
    .item-name {
        font-size: 14px;
        color: #fbc323;
        font-weight: 800;
        font-stretch: 90%;
        text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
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
