<script setup>
import { editInfo } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import constant from '@/utils/constant';
import { X } from 'lucide-vue-next';
import { onMounted, ref, watch } from 'vue';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { normalBtnSound, setSound, isSoundsOpen } from '@/utils/soundsManager';
const props = defineProps({
    defaultValue: {
        type: String,
        default: ''
    }
});

const emit = defineEmits(['refresh']);

const { showReminder } = useReminderPopup();

const isOpen = defineModel();

const introInput = ref(props.defaultValue);
const validate = () => {
    const maxlength = 50;
    if (introInput.value.length > maxlength) {
        showReminder('公會簡介最多不得超過50字');
        return false;
    }

    return true;
};

const updateClubIntro = async () => {
    if (!validate()) {
        return;
    }
    showLoading();
    try {
        const resp = await editInfo({
            info: introInput.value
        });

        const { code } = resp.data;
        if (code === constant.ResponseCode.Success) {
            showReminder('編輯完成');
            isOpen.value = false;
            emit('refresh');
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
        setSound(normalBtnSound, isSoundsOpen);
    }
};
</script>

<template>
    <BasePopup :title="'編輯簡介'" v-model="isOpen" @close="isOpen = false">
        <template #content>
            <div class="flex flex-col items-center gap-y-4 pb-4">
                <div class="flex justify-center relative">
                    <textarea
                        placeholder="請輸入新簡介"
                        v-model="introInput"
                        type="text"
                        rows="5"
                        cols="32"
                        maxlength="50"
                        class="rounded-lg resize-none club-info-board focus:outline-[#F16327 focus:outline-[#F16327]"
                    ></textarea>
                    <X
                        class="absolute text-white bg-[#999999] rounded-full right-4 top-2 cursor-pointer"
                        @click="introInput = ''"
                    />
                </div>
                <div class="text-center text-[#666666]">最多50個中文字</div>
                <ClubButton
                    type="confirm"
                    text="確定"
                    size="md"
                    class="text-center"
                    @click="updateClubIntro"
                />
            </div>
        </template>
    </BasePopup>
</template>
<style scoped>
textarea {
    padding-right: 18px;
    max-height: 300px;
}
</style>
