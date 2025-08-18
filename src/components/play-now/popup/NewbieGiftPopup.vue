<script setup>
import BasePopup from './BasePopup.vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { verifyRewardCode } from '@/api/reward';
import { storeToRefs } from 'pinia';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { useReminderPopup } from '@/composables/useReminderPopup';

const { officialProfile } = storeToRefs(useUserInfoStore());
const { showReminder } = useReminderPopup();
const isOpen = defineModel();

const getNewbieGift = async () => {
    try {
        const result = await verifyRewardCode({
            code: 'newbiegift888888' // 新手禮包代碼
        });

        const { status } = result.data.data;
        if (status === 'success') {
            const { data } = result.data;
            if (data.amount_free_final > 0) {
                officialProfile.value.amountFree = data.amount_free_final;
            }
            if (data.amount_pay_finaly > 0) {
                officialProfile.value.amountPay = data.amount_pay_finaly;
            }

            officialProfile.value.isFortuneGold = false;
            showReminder('領取成功');
            return;
        }

        showReminder('領取失敗');
    } catch (err) {
        console.error(err);
    } finally {
        isOpen.value = false;
    }
};
</script>

<template>
    <BasePopup
        v-model="isOpen"
        :withCloseUI="false"
        :title="'歡迎加入金金財寶'"
    >
        <template #content>
            <div class="flex flex-col items-center gap-y-2 px-4">
                <img
                    class="w-3/4"
                    src="@/assets/images/play-now/fortune-banner.webp"
                    alt=""
                />
                <p class="text-[#333333] font-bold py-4 text-center leading-8">
                    恭喜成為金金財寶娛樂城會員！
                    <br />
                    為了感謝您的加入，在此送上 888,888 幸運幣
                    <br />
                    立即進遊戲享受極致刺激的娛樂體驗吧！
                </p>
                <img src="@/assets/images/play-now/gift-icon.webp" alt="" />
            </div>
        </template>
        <template #footer>
            <div class="flex justify-center py-10">
                <GenericBtn
                    size="small"
                    color="newLightGreen"
                    text="領取"
                    :is-border-exist="true"
                    :btnFn="getNewbieGift"
                />
            </div>
        </template>
    </BasePopup>
</template>
