<script setup>
import { logout } from '@/api/account';
import { invite } from '@/api/event';
import { modify } from '@/api/member';
import { verifyRewardCode } from '@/api/reward';
import BaseList from '@/components/official/BaseList.vue';
import { useClipboard } from '@/composables/useClipboard';
import { useLineLogin } from '@/composables/useLineLogin';
import router from '@/router';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import {
    formatWithCommas,
    getVIPImage,
    validateNickName
} from '@/utils/common';
import constant from '@/utils/constant';
import { Copy, Share2, SquarePen } from 'lucide-vue-next';
import { storeToRefs } from 'pinia';
import { nextTick, onMounted, ref, useTemplateRef, watch } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const uStore = useUserInfoStore();
const { copyToClipboard } = useClipboard();
const { handleUserProfile } = useLineLogin();

const { officialProfile } = storeToRefs(uStore);

const menuItems = [
    { label: '個人資訊', key: 'personal-info' },
    { label: '序號兌換', key: 'redeem-code' }
];

const nickNameInputRef = useTemplateRef('nickNameInputRef');
const inviteInputRef = useTemplateRef('inviteInputRef');
const activeTab = ref(menuItems[0]);
const redeemCode = ref('');
const isNicknameEditable = ref(false);
const isInviteCodeEditable = ref(false);
const nickName = ref('');
const bindInviteCode = ref(officialProfile.value.bindInviteCode);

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
            alert(
                '兌換失敗，帳號已兌換過此組序號或此序號已被使用過，請重新確認。'
            );
            return;
        }

        alert('兌換成功！');
        redeemCode.value = '';

        await uStore.updateCoin();
    } catch (err) {
        console.error(err);
    }
};

const handleLogout = async () => {
    try {
        const params = {
            amount_free: 0,
            amount_pay: 0,
            token: uStore.officialProfile.token,
            trace_id: ''
        };

        const result = confirm('確定要登出嗎？');
        if (result) {
            await logout(params);
            uStore.userLogout();
            sessionStorage.removeItem('token');
            router.push('/');
        }
    } catch (err) {
        console.error(err);
    }
};

const confirmModifyNickName = () => {
    if (isNicknameEditable.value) {
        isNicknameEditable.value = false;
        return;
    }

    const result = confirm('暱稱可免費修改一次，是否要修改暱稱？');

    if (result) {
        isNicknameEditable.value = true;
        nextTick(() => {
            nickNameInputRef.value.focus();
        });
    } else {
        cancelModifyNickName();
    }
};

const confirmModifyBindInviteCode = () => {
    if (isInviteCodeEditable.value) {
        isInviteCodeEditable.value = false;
        return;
    }

    const result = confirm(
        '輸入有效邀請碼，即可獲得受邀獎勵！\n 注意！邀請碼提交後將無法修改！請確認邀請碼無誤！'
    );

    if (result) {
        isInviteCodeEditable.value = true;
        nextTick(() => {
            inviteInputRef.value.focus();
        });
    } else {
        isInviteCodeEditable.value = false;
    }
};

const cancelModifyNickName = () => {
    isNicknameEditable.value = false;
    nickName.value = officialProfile.value.nickName;
};

const cancelBindInviteCode = () => {
    isInviteCodeEditable.value = false;
    bindInviteCode.value = '';
};
9;

const validate = async (nickname) => {
    if (nickname === officialProfile.value.nickName) {
        alert('請確認輸入暱稱與原暱稱不同');
        return false;
    }

    if (!validateNickName(nickname)) {
        alert('請確認輸入暱稱為 2-6 個中文字、2-12 的英數字組合');
        return false;
    }

    return true;
};

const submitModifyNickName = async () => {
    const isVaild = await validate(nickName.value);
    if (!isVaild) {
        return;
    }

    const isConfirm = confirm(`確定要修改暱稱為「${nickName.value}」嗎？`);
    if (!isConfirm) {
        cancelModifyNickName();
        return;
    }

    try {
        const result = await modify({ new_nickname: nickName.value });

        const { code } = result.data;

        if (code === constant.ResponseCode.Success) {
            const { updateUserInformation } = useUserInfoStore();
            alert('暱稱修改成功！');
            await updateUserInformation();
            officialProfile.value.modifyCount++;
            isNicknameEditable.value = false;
        }
    } catch (err) {
        if (
            err.response.data.code === constant.ResponseCode.ErrorCodeErrorJWT
        ) {
            alert('請確認您的網路連線是否正常，請重新操作');
            return;
        }
        alert(constant.ErrorCodeMessage[err.response.data.code]);
    }
};

const submitBindInviteCode = async () => {
    const isConfirm = confirm(
        '注意！邀請碼提交後將無法修改！請確認邀請碼無誤！'
    );
    if (!isConfirm) {
        cancelBindInviteCode();
        return;
    }
    try {
        const result = await invite({ invite_code: bindInviteCode.value });

        const { code } = result.data;

        if (code === constant.ResponseCode.Success) {
            alert('邀請碼綁定成功！');
            officialProfile.value.bindInviteCode = bindInviteCode.value;
            isInviteCodeEditable.value = false;
        }
    } catch (err) {
        const errorCode = err.response.data.code;
        alert(`${constant.ErrorCodeMessage[errorCode]}`);
    }
};

watch(
    () => activeTab.value,
    (newTab) => {
        router.replace({ query: { tab: newTab.key } });
    }
);

onMounted(async () => {
    const token = sessionStorage.getItem('token');
    if (token) {
        const parseToken = JSON.parse(token);
        await handleUserProfile(parseToken);
    }

    if (!uStore.isLoggin) {
        alert('請先登入');
        uStore.dialog.register = true;
        router.go(-1);
        return;
    }

    const queryTab = route.query.tab;
    if (queryTab) {
        activeTab.value = menuItems.find((item) => item.key === queryTab);
    }

    nickName.value = officialProfile.value.nickName;
});
</script>
<template>
    <section
        class="w-full xs:h-full lg:w-3/4 mx-auto flex flex-col gap-y-4 p-4 lg:flex-row xs:justify-between gap-x-4 pt-[200px]"
    >
        <div class="2xl:w-1/4 h-fit rounded-xl">
            <BaseList :list="menuItems" v-model="activeTab">
                <template #default>
                    <img
                        src="@/assets/images/logo.webp"
                        alt=""
                        class="mt-auto mx-auto max-w-[200px]"
                    />
                </template>
            </BaseList>
        </div>
        <div
            class="px-4 py-6 mb-10 bg-gray-800/80 w-full h-full flex flex-col items-center justify-between text-left rounded-xl bg-wine-gradient text-white"
        >
            <div class="w-full">
                <span class="font-bold text-3xl lg:text-left">
                    {{ activeTab.label }}
                </span>
                <hr class="my-4" />
                <div v-if="activeTab.key === 'personal-info'">
                    <ul class="flex flex-col justify-between gap-y-8">
                        <li
                            class="flex flex-wrap xs:flex-nowrap flex-col xs:flex-row items-center gap-2"
                        >
                            <span class="inline-block xs:w-28">邀請碼：</span>
                            <span
                                class="text-white rounded-lg px-2 py-1 w-full text-left bg-white/30"
                            >
                                {{ officialProfile.inviteCode }}
                            </span>
                            <!-- <input
                                type="text"
                                v-model="officialProfile.inviteCode"
                                class="text-white rounded-lg px-2 py-1 w-full text-left disabled:text-white"
                                disabled
                            /> -->
                            <div class="flex gap-x-2 items-center">
                                <Share2
                                    :size="32"
                                    class="block lg:hidden cursor-pointer border rounded-md p-1"
                                ></Share2>
                                <Copy
                                    :size="32"
                                    class="cursor-pointer border rounded-md p-1"
                                    @click="
                                        copyToClipboard(
                                            officialProfile.inviteCode,
                                            '邀請碼已複製！'
                                        )
                                    "
                                ></Copy>
                            </div>
                        </li>
                        <li
                            class="flex flex-col xs:flex-row xs:flex-wrap gap-2 items-center"
                        >
                            <div
                                class="flex flex-col xs:flex-row w-full items-center"
                                :class="{
                                    'gap-2':
                                        officialProfile.bindInviteCode === ''
                                }"
                            >
                                <span class="inline-block xs:w-28">
                                    推薦邀請碼：
                                </span>
                                <div class="relative flex items-center w-full">
                                    <input
                                        type="text"
                                        ref="inviteInputRef"
                                        v-model="bindInviteCode"
                                        class="text-black rounded-lg px-2 py-1 w-full text-left disabled:text-white"
                                        :disabled="!isInviteCodeEditable"
                                    />
                                    <button
                                        v-if="isInviteCodeEditable"
                                        type="button"
                                        class="absolute right-2 text-white bg-blue-500 rounded-lg text-lg font-bold px-1 xs:px-6"
                                        @click="submitBindInviteCode"
                                    >
                                        確定
                                    </button>
                                </div>
                                <div class="flex items-center">
                                    <SquarePen
                                        v-if="
                                            officialProfile.bindInviteCode ===
                                            ''
                                        "
                                        :size="32"
                                        class="cursor-pointer border rounded-md p-1"
                                        @click="confirmModifyBindInviteCode"
                                    />
                                </div>
                            </div>
                            <p
                                v-show="isInviteCodeEditable"
                                class="text-white font-bold py-0.5 w-full text-center"
                            >
                                推薦邀請碼綁定後將無法更改！
                            </p>
                        </li>
                        <li class="flex flex-col xs:flex-row items-center">
                            <span class="inline-block xs:w-28">手機門號：</span>
                            <span
                                class="text-white rounded-lg px-2 py-1 w-full text-left bg-white/30"
                            >
                                {{ officialProfile.phone }}
                            </span>
                            <!-- <input
                                type="text"
                                disabled
                                class="rounded-lg px-2 py-1 w-full text-left disabled:text-white"
                                :value="officialProfile.phone"
                            /> -->
                        </li>
                        <li
                            class="flex flex-col xs:flex-row gap-2 items-center"
                        >
                            <span class="inline-block xs:w-28">UID：</span>
                            <span
                                class="text-white rounded-lg px-2 py-1 w-full text-left bg-white/30"
                            >
                                {{ officialProfile.seqUserId }}
                            </span>
                            <Copy
                                :size="32"
                                class="cursor-pointer border rounded-md p-1"
                                @click="
                                    copyToClipboard(
                                        officialProfile.seqUserId,
                                        'UID已複製！'
                                    )
                                "
                            ></Copy>
                        </li>
                        <li class="flex flex-col xs:flex-row items-center">
                            <span class="inline-block xs:w-28">VIP：</span>
                            <img
                                class="w-20 h-10"
                                :src="getVIPImage(officialProfile.vip)"
                                alt="VIP Level"
                            />
                        </li>
                        <li
                            class="flex flex-col xs:flex-row xs:flex-wrap gap-2 items-center"
                        >
                            <div class="flex w-full items-center">
                                <span class="inline-block xs:w-28">暱稱：</span>
                                <div
                                    class="w-full flex flex-col gap-2 lg:flex-row items-center"
                                >
                                    <div
                                        class="relative flex items-center w-full"
                                    >
                                        <input
                                            type="text"
                                            ref="nickNameInputRef"
                                            :disabled="!isNicknameEditable"
                                            class="text-black rounded-lg px-2 py-1 w-full text-left disabled:text-white"
                                            v-model="nickName"
                                            minlength="2"
                                            maxlength="12"
                                        />
                                        <button
                                            v-if="isNicknameEditable"
                                            type="button"
                                            class="absolute right-2 text-white bg-blue-500 rounded-lg text-lg font-bold px-6"
                                            @click="submitModifyNickName"
                                        >
                                            確定
                                        </button>
                                    </div>
                                    <div class="flex gap-2">
                                        <Copy
                                            :size="32"
                                            class="cursor-pointer border rounded-md p-1"
                                            @click="
                                                copyToClipboard(
                                                    nickName,
                                                    '暱稱已複製！'
                                                )
                                            "
                                        ></Copy>
                                        <SquarePen
                                            v-if="
                                                officialProfile.modifyCount ===
                                                0
                                            "
                                            :size="32"
                                            class="cursor-pointer border rounded-md p-1"
                                            @click="confirmModifyNickName"
                                        />
                                    </div>
                                </div>
                            </div>
                            <p
                                v-show="isNicknameEditable"
                                class="text-white font-bold py-0.5 w-full text-center"
                            >
                                暱稱可免費修改一次，中文限2 ~ 6字、或2 ~
                                12位英數，不可重複。輸入後請點選確定完成修改
                            </p>
                        </li>
                        <li class="flex flex-col xs:flex-row items-center">
                            <span class="inline-block xs:w-28">寶幣餘額：</span>
                            <span
                                class="text-white rounded-lg px-2 py-1 w-full text-left bg-white/30"
                            >
                                {{
                                    formatWithCommas(officialProfile.amountPay)
                                }}
                            </span>
                            <!-- <input
                                type="text"
                                disabled
                                class="text-white rounded-lg px-2 py-1 w-full text-center lg:text-left disabled:text-white"
                                :value="
                                    formatWithCommas(officialProfile.amountPay)
                                "
                            /> -->
                        </li>
                        <li class="flex flex-col xs:flex-row items-center">
                            <span class="inline-block xs:w-28">
                                幸運幣餘額：
                            </span>
                            <span
                                class="text-white rounded-lg px-2 py-1 w-full text-left bg-white/30"
                            >
                                {{
                                    formatWithCommas(officialProfile.amountFree)
                                }}
                            </span>
                            <!-- <input
                                type="text"
                                disabled
                                class="text-white rounded-lg px-2 py-1 w-full text-center lg:text-left disabled:text-white"
                                :value="
                                    formatWithCommas(officialProfile.amountFree)
                                "
                            /> -->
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

            <div class="flex justify-center items-end mt-10">
                <button
                    type="button"
                    class="px-6 py-2 bg-indigo-500 rounded-2xl text-white text-lg font-bold"
                    @click="handleLogout"
                >
                    登出
                </button>
            </div>
        </div>
    </section>
</template>
