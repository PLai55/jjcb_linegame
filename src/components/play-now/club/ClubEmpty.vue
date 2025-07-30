<script setup>
import { getInfoSimple, join } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import constant from '@/utils/constant';
import { X } from 'lucide-vue-next';
import { ref } from 'vue';
import { useReminderPopup } from '@/composables/useReminderPopup';
import ClubInfo from './ClubInfo.vue';

const { showReminder } = useReminderPopup();
const clubCodeInput = ref('');
const searchClubResult = ref(null);

const searchClub = async () => {
    if (!clubCodeInput.value) {
        return;
    }
    showLoading();
    try {
        const resp = await getInfoSimple({
            code: clubCodeInput.value
        });

        const { code, data } = resp.data;
        if (code === constant.ResponseCode.Success) {
            searchClubResult.value = data;
        }

        clubCodeInput.value = '';
    } catch (error) {
        showReminder('找不到公會');
        console.error('API 錯誤:', error);
    } finally {
        hideLoading();
    }
};

const applyToClub = async () => {
    showLoading();
    try {
        const resp = await join({
            code: searchClubResult.value.code
        });

        const { code } = resp.data;
        if (code === constant.ResponseCode.Success) {
            showReminder('已申請加入公會');
        }
    } catch (err) {
        const { code } = err.response.data;
        if (
            code === constant.ResponseCode.ErrorCodeJoinClubFail ||
            code === constant.ResponseCode.ErrorCodeAlreadyUserByAnotherUser
        ) {
            showReminder(`${constant.ErrorCodeMessage[code]}`);
        }
        console.error(err);
    } finally {
        hideLoading();
    }
};
</script>
<template>
    <template v-if="!searchClubResult">
        <div class="flex flex-col items-center gap-y-6">
            <div class="bg-white py-4 rounded-lg text-black w-full">
                尚未加入公會,請輸入公會邀請碼進行查詢
            </div>
            <div class="flex justify-center w-full">
                <div class="relative w-3/4">
                    <input
                        v-model.trim="clubCodeInput"
                        type="text"
                        placeholder="請輸入公會邀請碼"
                        class="h-12 w-full rounded-lg px-4"
                    />
                    <X
                        class="absolute right-2 text-white bg-[#6C727F] rounded-full cursor-pointer top-1/2 transform -translate-y-1/2"
                        @click="clubCodeInput = ''"
                    />
                </div>
            </div>
            <div class="flex w-fit justify-center">
                <ClubButton
                    type="primary"
                    text="查詢"
                    size="md"
                    @click="searchClub"
                />
            </div>
        </div>
    </template>
    <template v-else>
        <ClubInfo :clubInfo="searchClubResult" />
        <div class="mt-10 w-full">
            <ClubButton
                type="primary"
                size="md"
                text="申請加入"
                @click="applyToClub"
            />
        </div>
    </template>
</template>
