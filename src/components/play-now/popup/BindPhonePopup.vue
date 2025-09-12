<script setup>
import { ref } from 'vue';
import BasePopup from './BasePopup.vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { endOfDay, getTime } from 'date-fns';

const emit = defineEmits(['openMine']);

const isOpen = defineModel();
const isChecked = ref(false);

function goMinePopup() {
    isOpen.value = false;
    emit('openMine');
}

function closePopup() {
    if (isChecked.value) {
        const expiry = getTime(endOfDay(new Date()));
        const reminderData = {
            value: true,
            expiry: expiry
        };

        localStorage.setItem('bindPhoneReminder', JSON.stringify(reminderData));
    }

    isOpen.value = false;
}
</script>

<template>
    <BasePopup
        v-model="isOpen"
        :withCloseUI="false"
        :title="'綁定手機門號拿好禮'"
        @close="closePopup"
    >
        <template #content>
            <div class="flex flex-col items-center gap-y-6 px-4">
                <img
                    class="w-3/4"
                    src="@/assets/images/play-now/fortune-banner.webp"
                    alt=""
                />
                <p class="text-[#333333] font-bold py-4 text-center leading-8">
                    親愛的金寶：
                    <br />
                    為確保您的帳號安全以提供更完善的服務並同意告知各項相關訊息，請立即綁定手機門號。
                    <br />
                    綁定手機門號成功後，還可以領取以下好禮！
                </p>
                <div class="flex justify-center items-center gap-x-8">
                    <div class="w-8 h-8 flex flex-col items-center">
                        <img
                            src="@/assets/images/play-now/icon-coin-01.webp"
                            alt=""
                            class="w-full h-full"
                        />
                        <span class="text-sm text-[#333333] font-bold">
                            1,000
                        </span>
                    </div>
                    <div class="w-8 h-8 flex flex-col items-center">
                        <img
                            src="@/assets/images/play-now/icon-coin-02.webp"
                            alt=""
                            class="w-full h-full"
                        />
                        <span class="text-sm font-bold text-[#333333]">
                            50,000
                        </span>
                    </div>
                </div>
            </div>
        </template>
        <template #footer>
            <div
                class="flex flex-col items-center gap-y-4 justify-center py-10"
            >
                <GenericBtn
                    size="medium"
                    color="newLightGreen"
                    text="立即綁定"
                    :is-border-exist="true"
                    @click="goMinePopup"
                    :btnFn="() => {}"
                />
                <GenericBtn
                    size="medium"
                    color="gray"
                    :is-border-exist="true"
                    text="下次再說"
                    :btnFn="closePopup"
                />

                <div class="flex gap-x-2">
                    <input
                        id="bindPhoneReminderInput"
                        type="checkbox"
                        v-model="isChecked"
                    />
                    <label for="bindPhoneReminderInput" class="text-[#3333333]">
                        今日不再提醒
                    </label>
                </div>
            </div>
        </template>
    </BasePopup>
</template>
