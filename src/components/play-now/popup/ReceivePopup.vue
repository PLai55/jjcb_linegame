<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { ChevronsDown } from 'lucide-vue-next';

import { ref, useTemplateRef } from 'vue';

const isOpen = defineModel();
const rewardList = useTemplateRef('rewardList');

// 提示訊息
const showHint = ref(false);
const hasScrolledToBottom = ref(false);

function checkScroll() {
    const el = rewardList.value;
    if (el && !hasScrolledToBottom.value) {
        const isScrollable = el.scrollHeight > el.clientHeight;
        const isAtBottom =
            el.scrollTop + el.clientHeight >= el.scrollHeight - 1;

        if (isAtBottom) {
            hasScrolledToBottom.value = true; // 記錄滾動到底
            showHint.value = false; // 永久隱藏提示
        } else {
            showHint.value = isScrollable; // 僅在可滾動時顯示提示
        }
    }
}
</script>
<template>
    <BasePopup :title="'領取成功'" v-model="isOpen">
        <template #content>
            <div class="text-white text-sm text-center">
                <div>已領取以下獎勵：</div>
                <div
                    ref="rewardList"
                    class="overflow-y-auto max-w-96 mx-auto"
                    @scroll="checkScroll"
                >
                    <p>123</p>
                    <p>123</p>
                    <p>123</p>
                    <p>123</p>
                    <p>123</p>
                    <p>123</p>
                    <p>123</p>
                </div>
                <!-- 滑動提示 -->
                <ChevronsDown
                    v-if="showHint"
                    class="sticky bottom-0 animate-pulse w-3/4 mx-auto"
                    :size="20"
                />
            </div>
        </template>
        <template #footer>
            <div class="py-4">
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
