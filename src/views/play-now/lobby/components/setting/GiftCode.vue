<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { defineAsyncComponent, ref, watch } from 'vue';
import { giftExchange } from '@/api/member/exchange/giftExchange';
import { useAuthStore } from '@/stores/useAuthStore';
import { verifyRewardCode } from '@/api/reward/reward';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';

const uStore = useUserInfoStore();
const authStore = useAuthStore();
const token = authStore.token;

const emit = defineEmits(['openPopupMidair']);
const giftCode = defineModel('giftCode');
const showWarning = ref(false);

const submitRewardCode = async () => {
    if (!giftCode.value) {
        showWarning.value = true;
        return;
    }

    try {
        const payload = {
            code: giftCode.value
        };
        const result = await verifyRewardCode(payload);

        const { status } = result.data.data;
        if (status !== constant.ResponseCode.Success) {
            alert('兌換失敗！');
            return;
        }

        alert('兌換成功！');
        giftCode.value = '';

        const { updateUserInformation } = uStore();
        await updateUserInformation();
    } catch (err) {
        console.error(err);
    }
};
watch(
    () => giftCode.value,
    () => {
        if (giftCode.value && showWarning.value) {
            showWarning.value = false;
        }
    }
);
// const submit = async () => {
//     console.log('submit', typeof giftCode.value);

//     try {
//         const response = await giftExchange(giftCode.value, token);
//         // console.log('giftExchange API response:', response);

//         if (response.status === 'ok') {
//             emit(
//                 'openPopupMidair',
//                 '溫馨提醒',
//                 defineAsyncComponent(
//                     () =>
//                         import(
//                             '@/views/play-now/lobby/components/setting/GiftCodeSucess.vue'
//                         )
//                 )
//             );
//         }

//         if (response.statusCode === -1) {
//             // console.log('alert msg', response.msg);

//             emit(
//                 'openPopupMidair',
//                 '溫馨提醒',
//                 defineAsyncComponent(
//                     () =>
//                         import(
//                             '@/views/play-now/lobby/components/setting/GiftCodeFail.vue'
//                         )
//                 )
//             );
//         }
//     } catch (error) {
//         console.error('Fetching API Error:', error);
//     }
// };
</script>
<template>
    <div class="flex flex-col items-center gap-8 mt-5 mb-5">
        <div class="text-[18px]">請輸入兌換碼</div>
        <input type="text" placeholder="輸入兌換碼" v-model="giftCode" />
        <span v-show="showWarning" class="text-red-500 text-sm">
            兌換碼不能為空
        </span>
        <GenericBtn
            text="確定"
            :btn-fn="submitRewardCode"
            color="green"
            size="small"
        />
    </div>
</template>

<style scoped>
input {
    height: 40px;
    padding: 0 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
    box-sizing: border-box;
    background-color: #d5c1e4;
    text-align: center;
    color: #877191;
    &::placeholder {
        text-align: center;
        color: #877191;
    }
}
</style>
