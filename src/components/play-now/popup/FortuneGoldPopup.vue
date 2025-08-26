<script setup>
import BasePopup from './BasePopup.vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { fortuneGold } from '@/api/reward';
import { storeToRefs } from 'pinia';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { useReminderPopup } from '@/composables/useReminderPopup';

const { officialProfile } = storeToRefs(useUserInfoStore());

const { showReminder } = useReminderPopup();
const isOpen = defineModel();

const getFortuneGold = async () => {
    try {
        const result = await fortuneGold();

        const { status } = result.data.data;
        if (status === 'success') {
            const { data } = result.data;

            if (data.amount_free_final > 0) {
                officialProfile.value.amountFree = data.amount_free_final;
            }
            officialProfile.value.amountFree = data.amount_free_final;
            officialProfile.value.isFortuneGold = false;

            await showReminder('領取成功');
            return;
        }
        officialProfile.value.isFortuneGold = false;
        await showReminder('領取失敗');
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
        :title="'您的發財金已準備好'"
    >
        <template #content>
            <div class="flex flex-col items-center gap-y-6">
                <img
                    class="w-3/4"
                    src="@/assets/images/play-now/fortune-banner.webp"
                    alt=""
                />
                <p
                    class="font-bold py-4 text-center text-[#7D523D] text-[18px]"
                >
                    快領取發財金，到遊戲內盡情遊玩吧！
                </p>
                <img
                    src="@/assets/images/play-now/money-bag.png "
                    class="w-1/2"
                    alt=""
                />
            </div>
        </template>
        <template #footer>
            <div class="flex justify-center py-10">
                <GenericBtn
                    size="small"
                    :color="'newLightGreen'"
                    :is-border-exist="true"
                    text="領取"
                    :btnFn="getFortuneGold"
                />
            </div>
        </template>
    </BasePopup>
</template>
