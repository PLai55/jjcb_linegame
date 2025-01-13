<script setup>
import {
    Settings,
    MessageCircle,
    Mail,
    Facebook,
    Instagram
} from 'lucide-vue-next';

const aboutUsItems = [
    {
        name: '維護時間',
        info: '每週二 09:30-12:00',
        icon: Settings
    },
    {
        name: '客服信箱',
        info: 'CS@9453vip.com',
        icon: Mail,
        link: 'mailto:9453vip@heyungame.com'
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
    <div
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
                    <span class="text-yellow-400">{{ item.name }}</span>
                    <span>
                        <p>{{ item.info }}</p>
                    </span>
                </a>
            </div>
            <div v-else class="flex-1 text-sm">
                <span class="text-yellow-400">{{ item.name }}</span>
                <span>
                    <p>{{ item.info }}</p>
                </span>
            </div>
        </div>
    </div>
    <div
        class="w-full hidden lg:flex justify-around items-center flex-row py-6"
    >
        <div
            v-for="(item, index) in aboutUsItems"
            :key="index"
            class="item gap-x-2"
        >
            <div class="p-2 rounded-full bg-softPurple">
                <component
                    :is="item.icon"
                    :size="24"
                    class="text-bluishPurple"
                />
            </div>
            <div v-if="item.link">
                <a :href="item.link" target="_blank">
                    <span
                        class="text-customRed text-lg font-semibold font-stretch-90"
                    >
                        {{ item.name }}
                    </span>
                    <span>
                        <p>{{ item.info }}</p>
                    </span>
                </a>
            </div>
            <div v-else>
                <span
                    class="text-customRed text-lg font-semibold font-stretch-90"
                >
                    {{ item.name }}
                </span>
                <span>
                    <p>{{ item.info }}</p>
                </span>
            </div>
        </div>
    </div>
</template>

<style scoped>
.item {
    /* width: 25%; */

    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    text-align: left;

    .item-name {
        font-size: 14px;
        color: #fbc323;
        font-weight: 800;
        font-stretch: 90%;
        text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
    }

    /* .icon {
        width: 40px;
        height: 40px;
        background-color: rgba(178, 187, 196, 0.32);
        border-radius: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: row;
        margin-right: 8px;
    } */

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
