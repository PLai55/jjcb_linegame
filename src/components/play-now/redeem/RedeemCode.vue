<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { defineAsyncComponent } from 'vue';
import { verifyRewardCode } from '@/api/reward';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { storeToRefs } from 'pinia';
import { isSoundsOpen, normalBtnSound, setSound } from '@/utils/soundsManager';

const { officialProfile } = storeToRefs(useUserInfoStore());
const { showReminder } = useReminderPopup();
const emit = defineEmits(['openPopupMidair', 'close']);
const giftCode = defineModel('giftCode');

const close = () => {
    emit('close');
};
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
    setSound(normalBtnSound, isSoundsOpen);
    if (!giftCode.value) {
        showAlert();
        return;
    }

    try {
        const payload = {
            code: giftCode.value
        };
        const VIPLevelInsufficientMsg = 'Insufficient VIP level.';
        const successfullyRedeemedMsg = 'Reward processed and user updated.';
        const result = await verifyRewardCode(payload);
        if (result.data.data.message === successfullyRedeemedMsg) {
            await showReminder('恭喜您！兌換成功！');
            close();
            const { data } = result.data;
            officialProfile.value.amountFree = data.amount_free_final;
            officialProfile.value.amountPay = data.amount_pay_final;
            return;
        } else if (result.data.data.message === VIPLevelInsufficientMsg) {
            await showReminder(
                '兌換失敗，您的VIP等級不足，請提升您的VIP等級。'
            );
            return;
        } else {
            await showReminder(
                '兌換失敗，帳號已兌換過此組序號或此序號已被使用過，請重新確認。'
            );
            return;
        }
    } catch (err) {
        console.error(err);
    }
};
</script>
<template>
    <div class="flex flex-col items-center gap-8 mt-5 mb-5">
        <div class="redeem-code-title text-[18px] tex-[#7D523D]">
            請輸入兌換碼
        </div>
        <input
            type="text"
            placeholder="輸入兌換碼"
            v-model="giftCode"
            class="focus:outline-[#F16327]"
        />

        <GenericBtn
            :size="'normal'"
            :color="'newCoffee'"
            text="確定"
            class="mt-4"
            :btn-fn="submitRewardCode"
            :is-platinum-btn="true"
        />
    </div>
</template>

<style scoped>
.redeem-code-title {
    color: #7d523d;
    font-size: 16px;
    font-weight: 600;
}
input {
    width: 60%;
    height: 40px;
    padding: 0 10px;
    border: 1px solid #8c533a;
    border-radius: 100px;
    box-sizing: border-box;
    background-color: #fff;
    text-align: center;
    color: #000;
    &::placeholder {
        text-align: center;
        color: #999999;
    }
}
</style>
