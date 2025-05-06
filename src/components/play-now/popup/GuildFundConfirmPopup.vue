<script setup>
import { assignCashboxToUser, getClubInfo } from '@/api/club';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { useAvatarStore } from '@/stores/useAvatarStore';

import { ref, onMounted, watch } from 'vue';
import { X } from 'lucide-vue-next';

const { getAvatar } = useAvatarStore();

const props = defineProps({
    selectedMember: {
        type: Object,
        required: true
    }
});
const Confirmnput = ref('');

function ClearInput() {
    Confirmnput.value = '';
}

async function submitAssignment() {
    const amount = Number(Confirmnput.value);
    if (Confirmnput.value === '' || isNaN(amount) || amount <= 0) {
        alert('請入正確的金額');
        return;
    }

    const target_user_id = props.selectedMember?.user_id;
    if (!target_user_id) {
        alert('無效的會員資訊');
        return;
    }
    const payload = {
        amount,
        remark: '公會金庫分配',
        target_user_id: String(target_user_id)
    };
    try {
        const res = await assignCashboxToUser(payload);
        // console.log('API 回傳:', res);
        ClearInput();
        const updated = await getClubInfo();
        clubInfo.value = updated.data.data;
    } catch (error) {
        // console.error('API 錯誤:', error);
    }
}
const clubInfo = ref(null);
onMounted(async () => {
    try {
        const response = await getClubInfo();
        clubInfo.value = response.data.data;
        console.log(response);
    } catch (error) {
        console.error('Error fetching club info:', error);
    }
});
</script>

<template>
    <BasePopup :title="'金庫分配確認'">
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
                        <div class="text-[#FFC100]">公會金庫</div>
                        <div v-if="clubInfo" class="text-[#000000] font-bold">
                            {{ clubInfo.cahbox }}
                        </div>
                    </div>
                </div>
                <div>
                    <ul>
                        <div
                            class="flex bg-[#39292D] p-2 gap-1 justify-between items-center rounded mb-4"
                        >
                            <div class="flex gap-2 items-center">
                                <img
                                    class="w-10 h-10"
                                    :src="
                                        getAvatar(
                                            props.selectedMember?.user_seq_id,
                                            props.selectedMember?.avatar
                                        )
                                    "
                                    alt=""
                                />
                                <div class="w-full flex flex-col">
                                    <div class="text-left">
                                        <span class="text-white text-sm">
                                            {{ props.selectedMember?.nickname }}
                                        </span>
                                    </div>
                                    <div class="flex gap-2 items-center">
                                        <div
                                            class="text-[#452201] font-bold bg-[#FCCA43] px-3 rounded text-sm"
                                        >
                                            vip {{ props.selectedMember?.vip }}
                                        </div>
                                        <div
                                            class="text-white flex items-center gap-1 text-sm whitespace-nowrap"
                                        >
                                            <span
                                                v-if="
                                                    props.selectedMember
                                                        ?.is_online
                                                "
                                                class="w-3 h-3 bg-[#0BE039] rounded-full inline-block"
                                            ></span>
                                            <span
                                                v-else
                                                class="w-3 h-3 bg-[#BF2A23] rounded-full inline-block"
                                            ></span>
                                            在線
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div class="text-[#FCCA43]">分配目標會員</div>
                            </div>
                        </div>
                    </ul>
                </div>
                <div class="flex justify-center mb-3">
                    <div class="relative w-[90%]">
                        <input
                            v-model="Confirmnput"
                            type="text"
                            placeholder="請輸入金幣數量"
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
                <div>
                    <div class="text-white text-center">金庫需預留10萬</div>
                    <div class="text-white text-center">最多提領金額為</div>
                    <div class="text-white text-center">3,100,000.00</div>
                </div>
                <div class="flex justify-center my-2">
                    <div
                        class="text-[14px] bg-[#5BC699] text-white text-center py-[5px] px-[15px] rounded-[70px] cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px] w-[90px]"
                        @click="submitAssignment"
                    >
                        確定
                    </div>
                </div>
            </div>
        </template>
    </BasePopup>
</template>

<style></style>
