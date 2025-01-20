<script setup>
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
        class="text-cream w-full flex justify-center items-center flex-row py-6"
    >
        <ul
            class="flex-wrap text-sm lg:text-base lg:4/5 flex justify-center items-center mx-auto gap-y-2"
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
        </ul>
        <div class="hidden lg:flex justify-end items-center flex-col">
            <img src="@/assets/images/18.jpg" alt="" class="w-16 h-16" />
        </div>
    </div>
    <div class="flex justify-start items-center flex-col mb-6">
        <p class="text-sm">
            Copyright © {{ currentYear }} All right reserved
            <br class="block lg:hidden" />
            金傳科技有限公司 版權所有
        </p>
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
