<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { ChevronsDown } from 'lucide-vue-next';
import { ref, useTemplateRef, watch } from 'vue';

const emit = defineEmits(['']);

const isOpen = defineModel();
async function closePopup() {
    isOpen.value = false;
}

watch(
    () => isOpen.value,
    async (newValue) => {
        if (newValue) {
        }
    }
);
</script>
<template>
    <BasePopup :title="'領取成功'" v-model="isOpen" @close="closePopup">
        <template #content>
            <div class="text-white text-sm text-center">
                <div>已領取以下獎勵：</div>
                <div class="overflow-y-auto max-w-96 mx-auto">
                    <!-- <p
                        v-for="(msg, index) in receiveMessages"
                        :key="`receiveMsg__${index}`"
                    >
                        {{ msg }}
                    </p> -->
                </div>
            </div>
        </template>
        <template #footer>
            <div class="py-4">
                <GenericBtn
                    size="small"
                    color="green"
                    text="確定"
                    :btn-fn="closePopup"
                />
            </div>
        </template>
    </BasePopup>
</template>
