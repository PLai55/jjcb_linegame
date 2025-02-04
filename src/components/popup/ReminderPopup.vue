<script setup>
import BasePopup from './BasePopup.vue';
import GenericBtn from '../data-entry/buttons/GenericBtn.vue';
defineProps({
    content: String
});

const isOpen = defineModel();
</script>

<template>
    <BasePopup v-model="isOpen" :withCloseUI="false" :title="'溫馨提醒'">
        <template #content>
            <div class="flex flex-col items-center gap-y-6 p-4 text-white">
                {{ content }}
            </div>
        </template>
        <template #footer>
            <div class="flex justify-center py-4">
                <GenericBtn
                    size="small"
                    color="green"
                    text="確定"
                    :btn-fn="() => (isOpen = false)"
                />
            </div>
        </template>
    </BasePopup>
</template>
