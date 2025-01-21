<template>
    <Teleport to="body">
        <Transition appear mode="out-in" enter-active-class="animate__animated animate__zoomIn">
            <div v-if="isOpen" class="background">
                <div class="popup">
                    <!-- 標題 -->
                    <div v-if="title" class="popup-header">
                        <h2>{{ title }}</h2>
                    </div>

                    <!-- 內容 (Slot) -->
                    <div class="popup-content">
                        <slot></slot>
                    </div>

                    <!-- 底部按鈕 -->
                    <div class="popup-footer">
                        <button v-if="withCloseUI" @click="closePopup">
                            關閉
                        </button>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { defineProps, defineEmits, watch } from "vue";

const props = defineProps({
    isOpen: Boolean,
    title: String,
    withCloseUI: {
        type: Boolean,
        default: true
    }
});

const emits = defineEmits(["close"]);

// 監聽 `isOpen` 變化
watch(
    () => props.isOpen,
    (newValue) => {
        if (!newValue) {
            emits("close");
        }
    }
);

const closePopup = () => {
    emits("close");
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
    opacity: 1;
}

.background {
    border-image: url(@/assets/images/play-now/login-board.png) 40 fill/ 24px;
    background-image: url(@/assets/images/play-now/login-board.png);
    background-size: 100% 100%;
}


.popup-overlay {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(5px);
    z-index: 1000;
}

.popup {
    width: 90%;
    max-width: 450px;
    background: white;
    padding: 20px;
    border-radius: 10px;
    text-align: center;
}

.popup-header {
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 15px;
}

.popup-content {
    padding: 10px;
}

.popup-footer {
    margin-top: 15px;
}

button {
    padding: 10px 20px;
    border: none;
    background: #007aff;
    color: white;
    cursor: pointer;
    border-radius: 5px;
}
</style>
