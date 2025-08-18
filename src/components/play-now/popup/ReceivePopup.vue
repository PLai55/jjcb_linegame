<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { formatWithCommas } from '@/utils/common';
import { ChevronsDown } from 'lucide-vue-next';
import { nextTick, ref, useTemplateRef, watch } from 'vue';

const props = defineProps({
    receiveItems: Array
});

const emit = defineEmits(['refreshList']);

const isOpen = defineModel();

const rewardList = useTemplateRef('rewardList');
const receiveMessages = ref([]);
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

function processReceiveItems(attached) {
    let messages = [];

    const itemsArr = attached;
    itemsArr.forEach((item) => {
        if (item.amount_pay !== 0) {
            messages.push(`寶幣 x ${formatWithCommas(item.amount_pay, 0)}`);
        }
        if (item.amount_free !== 0) {
            messages.push(`幸運幣 x ${formatWithCommas(item.amount_free, 0)}`);
        }
    });

    receiveMessages.value = messages;
}

async function closePopup() {
    isOpen.value = false;
    emit('refreshList');
}

watch(
    () => isOpen.value,
    async (newValue) => {
        if (newValue && props.receiveItems) {
            processReceiveItems(props.receiveItems);
        }
    }
);

watch(
    () => receiveMessages.value,
    async () => {
        await nextTick();
        checkScroll();
    }
);
</script>
<template>
    <BasePopup :title="'領取成功'" v-model="isOpen" @close="closePopup">
        <template #content>
            <div class="text-black text-sm text-center text-bold">
                <div>已領取以下獎勵：</div>
                <div
                    ref="rewardList"
                    class="overflow-y-auto max-h-96 mx-auto"
                    @scroll="checkScroll"
                >
                    <p
                        v-for="(msg, index) in receiveMessages"
                        :key="`receiveMsg__${index}`"
                    >
                        {{ msg }}
                    </p>
                </div>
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
                    color="newLightGreen"
                    text="確定"
                    :is-border-exist="true"
                    :btn-fn="closePopup"
                />
            </div>
        </template>
    </BasePopup>
</template>
