<script setup>
const appVersion = import.meta.env.VITE_APP_VERSION;

const currentYear = new Date().getFullYear();
const footerMneuItem = [
    {
        label: '服務條款',
        tab: 'Terms'
    },
    {
        label: '隱私政策',
        tab: 'Privacy'
    },
    {
        label: '遊戲規章',
        tab: 'Rules'
    },
    {
        label: '詐騙宣導',
        tab: 'AntiFraud'
    },
    {
        label: '停權列表',
        tab: 'BanList'
    },
    // {
    //     label: '下載專區',
    //     tab: 'Downloads'
    // },
    {
        label: '申請文件',
        tab: 'Documents'
    }
];
</script>

<template>
    <div
        class="text-cream w-full flex flex-col xl:flex-row gap-y-3 items-center py-6"
    >
        <ul
            class="flex-wrap w-fit text-sm lg:text-base flex justify-center items-center mx-auto gap-y-2"
        >
            <li
                v-for="(item, index) in footerMneuItem"
                :key="`footer__${index}`"
                class="text-cream text-sm px-8"
            >
                <RouterLink
                    :to="{ path: '/service', query: { tab: item.tab } }"
                >
                    {{ item.label }}
                </RouterLink>
            </li>
            <li class="w-full lg:w-fit flex justify-center">
                <img src="@/assets/images/18.webp" alt="" class="w-16 h-16" />
            </li>
        </ul>
    </div>
    <div class="w-full flex justify-center items-center mb-6">
        <p class="text-sm flex-1">
            Copyright © {{ currentYear }} All right reserved
            <br class="block lg:hidden" />
            金傳科技有限公司 版權所有
        </p>
        <span class="text-xs">{{ appVersion }}</span>
    </div>
</template>

<style scoped>
.copyright {
    p {
        /* font-size: 12px; */
        color: #fff8e4;
        text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
        line-height: 24px;
        word-break: break-word;
        white-space: break-spaces;
    }

    a {
        /* font-size: 12px; */
        color: #fafafa;
        text-decoration: none;
    }
}
</style>
