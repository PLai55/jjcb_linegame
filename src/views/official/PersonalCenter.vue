<script setup>
import { Share2, Copy } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { getVIPImage, formatWithCommas } from '@/utils/common';
import { verifyRewardCode } from '@/api/reward/reward';
const uStore = useUserInfoStore();

const userProfile = computed(() => uStore.officialProfile);
const menuItems = [
    { label: '個人資訊', key: 'personal-info' },
    { label: '序號兌換', key: 'redeem-code' }
];

const activeTab = ref(menuItems[0]);
const redeemCode = ref('');
const copyInviteCode = async () => {
    try {
        if (userProfile.value.inviteCode !== '') {
            await navigator.clipboard.writeText(userProfile.value.inviteCode);
            alert('邀請碼已複製！');
        }
    } catch (err) {}
};

const submitRewardCode = async () => {
    if (!redeemCode.value) {
        return;
    }

    try {
        const payload = {
            code: redeemCode.value
        };
        const result = await verifyRewardCode(payload);

        const { status } = result.data.data;
        if (status !== 'success') {
            alert('兌換失敗！');
            return;
        }

        alert('兌換成功！');
        redeemCode.value = '';
    } catch (err) {
        console.error(err);
    }
};
</script>
<template>
    <section
        class="w-full xs:h-[800px] lg:w-2/3 mx-auto flex flex-col gap-y-4 py-8 px-4 lg:flex-row xs:justify-between gap-x-4 pt-[200px] text-white"
    >
        <ul
            class="flex flex-col justify-start gap-y-4 bg-gray-800/80 lg:w-1/3 rounded-xl py-10"
        >
            <li v-for="item in menuItems" :key="item.key" class="font-bold">
                <button
                    type="button"
                    class="pb-1 border-b-8"
                    :class="{
                        'border-b-gray-400 text-bluishPurple':
                            activeTab.label !== item.label,
                        ' border-b-purple-400 text-white w-1/3':
                            activeTab.label === item.label
                    }"
                    @click="activeTab = item"
                >
                    {{ item.label }}
                </button>
            </li>

            <!-- <li class="mt-auto">
                <button
                    type="button"
                    class="text-white bg-indigo-500 px-4 py-2 w-28 rounded-lg"
                    @click="logout"
                >
                    登出
                </button>
            </li> -->
        </ul>
        <div
            class="px-4 py-6 mb-10 bg-gray-800/80 w-full h-full text-left rounded-xl"
        >
            <p class="font-bold text-xl text-center lg:text-left">
                {{ activeTab.label }}
            </p>
            <hr class="my-4" />
            <div v-if="activeTab.label === '個人資訊'">
                <ul class="flex flex-col justify-between gap-y-8">
                    <li
                        class="flex flex-wrap xs:flex-nowrap flex-col gap-y-2 xs:flex-row items-center gap-x-2"
                    >
                        <span class="inline-block xs:w-28">邀請碼：</span>
                        <input
                            type="text"
                            v-model="userProfile.inviteCode"
                            class="rounded-lg px-2 py-1 w-full"
                            disabled
                        />
                        <div class="flex gap-x-2 items-center">
                            <Share2
                                :size="32"
                                class="block lg:hidden cursor-pointer border rounded-md p-1"
                            ></Share2>
                            <Copy
                                :size="32"
                                class="cursor-pointer border rounded-md p-1"
                                @click="copyInviteCode"
                            ></Copy>
                        </div>
                    </li>
                    <li class="flex flex-col xs:flex-row items-center">
                        <span class="inline-block xs:w-28">手機門號：</span>
                        <input
                            type="text"
                            disabled
                            class="rounded-lg px-2 py-1 w-full text-center lg:text-left"
                            value=""
                        />
                    </li>
                    <li class="flex flex-col xs:flex-row items-center">
                        <span class="inline-block xs:w-28">UID：</span>
                        <input
                            type="text"
                            disabled
                            class="rounded-lg px-2 py-1 w-full text-center lg:text-left"
                            v-model="userProfile.userId"
                        />
                    </li>
                    <li class="flex flex-col xs:flex-row items-center">
                        <span class="inline-block xs:w-28">VIP：</span>
                        <img
                            class="w-20 h-10"
                            :src="getVIPImage(uStore.officialProfile.vip)"
                            alt="VIP Level"
                        />
                    </li>
                    <li class="flex flex-col xs:flex-row items-center">
                        <span class="inline-block xs:w-28">暱稱：</span>
                        <input
                            type="text"
                            disabled
                            class="rounded-lg px-2 py-1 w-full text-center lg:text-left"
                            v-model="userProfile.nickName"
                        />
                    </li>
                    <li class="flex flex-col xs:flex-row items-center">
                        <span class="inline-block xs:w-28">寶幣餘額：</span>
                        <input
                            type="text"
                            disabled
                            class="rounded-lg px-2 py-1 w-full text-center lg:text-left"
                            :value="formatWithCommas(999999999)"
                        />
                    </li>
                    <li class="flex flex-col xs:flex-row items-center">
                        <span class="inline-block xs:w-28">幸運幣餘額：</span>
                        <input
                            type="text"
                            disabled
                            class="rounded-lg px-2 py-1 w-full text-center lg:text-left"
                            :value="formatWithCommas(999999999)"
                        />
                    </li>
                </ul>
            </div>
            <div v-else class="flex flex-col gap-y-4">
                <div class="flex flex-col gap-y-2 xs:flex-row items-center">
                    <span class="inline-block xs:w-36">輸入序號：</span>
                    <input
                        type="text"
                        v-model.trim()="redeemCode"
                        placeholder="請輸入序號"
                        class="rounded-lg px-2 py-1 w-full text-black"
                    />
                </div>
                <div class="mx-auto">
                    <button
                        type="button"
                        class="bg-blue-500 text-white px-2 py-1 rounded-lg w-20"
                        @click="submitRewardCode"
                    >
                        確定
                    </button>
                </div>
            </div>
        </div>
    </section>
</template>
