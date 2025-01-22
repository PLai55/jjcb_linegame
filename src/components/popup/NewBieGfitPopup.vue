<script setup>
import BasePopup from './BasePopup.vue';
import GenericBtn from '../data-entry/buttons/GenericBtn.vue';
const isOpen = defineModel();
</script>

<template>
    <BasePopup v-model="isOpen" :withCloseUI="false" :title="'您的發財金已準備好'">
        <template #content>
            <div class="flex flex-col items-center gap-y-6">
                <img class="w-3/4" src="@/assets/images/play-now/fortune-banner.png" alt="" />
                <p class="text-white font-bold py-4 text-sm">快領取發財金，到遊戲內盡情遊玩吧！</p>
                <img src="@/assets/images/play-now/gift-icon.png" alt="">
            </div>
        </template>
        <template #footer>
            <div class="flex justify-center py-10">
                <GenericBtn
                    size="small"
                    color="green"
                    text="領取"
                />
            </div>
        </template>
    </BasePopup>
</template>
