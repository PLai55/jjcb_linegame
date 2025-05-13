<script setup>
import { donate } from '@/api/club';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { exchangeCoin } from '@/api/game';
import NumberCounter from '@/components/data-entry/NumberCounter.vue';
import { storeToRefs } from 'pinia';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
const { officialProfile } = storeToRefs(useUserInfoStore());
import { ref } from 'vue';
import { X } from 'lucide-vue-next';

const donateInput = ref('');

function ClearInput() {
    donateInput.value = '';
}
const GuildDonateBtn = async () => {
    const amount = Number(donateInput.value);
    if (donateInput.value === '' || isNaN(amount) || amount <= 0) {
        alert('請入正確的金額');
        return;
    }
    const payload = { amount };
    const res = await donate(payload);
    // console.log('api回傳', res);
    ClearInput();
};
</script>

<template>
    <BasePopup :title="'金庫捐獻'">
        <template #content>
            <div class="px-4">
                <div
                    class="flex items-center gap-3 bg-white rounded-md p-2 mb-3"
                >
                    <div>
                        <img
                            class="w-[30px]"
                            src="@/assets/images/play-now/goldIcon.webp"
                            alt=""
                        />
                    </div>
                    <div>
                        <div class="text-[#FFC100]">遊戲幣餘額</div>
                        <div class="text-[#000000] font-bold">
                            <NumberCounter :end="officialProfile.amountPay" />
                        </div>
                    </div>
                </div>
                <div class="flex justify-center mb-3">
                    <div class="relative w-[90%]">
                        <input
                            v-model="donateInput"
                            type="text"
                            placeholder="請輸入提領金額"
                            style="
                                height: 35px;
                                text-align: center;
                                border-radius: 10px;
                                width: 100%;
                            "
                        />
                        <X
                            class="absolute right-[3%] text-[#fff] bg-[#6C727F] rounded-full cursor-pointer top-[50%] transform -translate-y-1/2"
                            @click="ClearInput"
                        />
                    </div>
                </div>
                <div class="flex justify-center mt-6 mb-4">
                    <div
                        class="text-[sm] bg-[#5BC699] text-white text-center py-[5px] px-[15px] rounded-[70px] cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px] w-[90px]"
                        @click="GuildDonateBtn"
                    >
                        確定
                    </div>
                </div>
            </div>
        </template>
    </BasePopup>
</template>

<style></style>
