<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { defineAsyncComponent } from 'vue';
import { giftExchange } from '@/api/member/exchange/giftExchange';
import { useAuthStore } from '@/stores/useAuthStore';
import { verifyRewardCode } from '@/api/v1/member/reward/reward';
import constant from '@/utils/constant';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const uStore = useUserInfoStore();
const emit = defineEmits(['openPopupMidair']);
const giftCode = defineModel('giftCode');

const showAlert = () => {
    const alert = document.createElement('div');
    alert.className = 'copy-alert';
    alert.textContent = '您尚未輸入活動碼';
    alert.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(139, 0, 0, 0.9);
      color: white;
      padding: 10px 20px;
      border-radius: 4px;
      z-index: 9999;
    `;

    document.body.appendChild(alert);

    setTimeout(() => {
        alert.remove();
    }, 1500);
};

const submitRewardCode = async () => {
    if (!giftCode.value) {
        console.log('empty');
        showAlert();
        return;
    }

    try {
        const payload = {
            code: giftCode.value
        };
        const result = await verifyRewardCode(payload);
        console.info('result', result);
        const { status } = result.data.data;
        if (status !== constant.ResponseCode.Success) {
            emit(
                'openPopupMidair',
                '溫馨提醒',
                defineAsyncComponent(
                    () =>
                        import(
                            '@/views/play-now/lobby/v1/nav-views/GiftCodeFail.vue'
                        )
                )
            );
            return;
        } else {
            const { updateUserInformation } = uStore();
            await updateUserInformation();
            emit(
                'openPopupMidair',
                '溫馨提醒',
                defineAsyncComponent(
                    () =>
                        import(
                            '@/views/play-now/lobby/v1/nav-views/GiftCodeSucess.vue'
                        )
                )
            );
            giftCode.value = '';
        }
    } catch (err) {
        console.error(err);
    }
};
</script>
<template>
    <div class="flex flex-col items-center gap-8 mt-5 mb-5">
        <div class="text-[18px]">請輸入兌換碼</div>
        <input type="text" placeholder="輸入兌換碼" v-model="giftCode" />

        <GenericBtn
            text="確定"
            :btn-fn="submitRewardCode"
            color="green"
            size="small"
        />
        <!--
        <GenericBtn text="確定" :btn-fn="submit" color="green" size="small" />-->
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
