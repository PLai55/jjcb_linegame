<script setup>
import router from '@/router';
import BasePopup from './BasePopup.vue';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';

const props = defineProps({
    title: String,
    withCloseUI: Boolean,
    message: String
});

const { resetNotify } = useChatServiceStore();
const emit = defineEmits(['afterLeave']);
const isOpen = defineModel();

const confirm = () => {
    isOpen.value = false;
    resetNotify();
    router.push('/play-now/login');
    emit('afterLeave');
};
</script>

<template>
    <BasePopup
        v-model="isOpen"
        :withCloseUI="false"
        :title="'提示'"
        @close="confirm"
    >
        <template #content>
            <div class="flex flex-col items-center gap-y-6 mb-4">
                <img
                    class="w-1/4"
                    src="@/assets/images/play-now/big-alert.webp"
                    alt=""
                />
                <p class="text-[#333333] font-bold py-4 text-sm text-center">
                    {{ message }}
                    <br />
                    如有任何登入問題，請與客服聯繫，謝謝。
                </p>
                <GenericBtn
                    size="small"
                    color="newLightGreen"
                    text="確定"
                    :is-border-exist="true"
                    :btn-fn="confirm"
                />
            </div>
        </template>
    </BasePopup>
</template>

<style scoped>
/* 背景淡入淡出 */
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

/* 進場動畫 */
.popup {
    background-color: #22283b;
}

.popup-header .normal {
    flex: 1 1;
    max-width: 120px;
}

.popup-header .normal span {
    padding: 10px 20px;
    height: 28px;
    border-radius: 100px;
    box-shadow:
        inset 2px 2px 1px 0 rgba(255, 255, 255, 0.247),
        inset -2px -2px 1px 0 #56405b;
    background-color: #8a6691;
}

.popup-header .active {
    flex: 1 1;
    max-width: 120px;
}

.popup-header .active span {
    height: 28px;
    padding: 10px 20px;
    border-radius: 100px;
    box-shadow:
        inset 2px 2px 2px 0 rgba(0, 0, 0, 0.167),
        inset -2px -2px 2px 0 rgba(255, 255, 255, 0.2);
    background-color: #413243;
}

.popup-header .title-wrapper {
    flex: 1 1;
    background-color: #935eaa;
    border-radius: 100px;
}

.popup-header .title-wrapper span {
    background: linear-gradient(0deg, #e7c761 0%, #ffffff 100%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
    white-space: nowrap;
}

.popup-header .title-wrapper::after {
    content: '';
    position: absolute;
    width: 98%;
    height: 94%;
    border-radius: 1000px;
    border-color: #da90b7;
    border-width: 1px;
}
</style>
