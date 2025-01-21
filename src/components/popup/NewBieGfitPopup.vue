<script setup>
import BasePopup from './BasePopup.vue';

const isOpen = defineModel();
</script>

<template>
    <BasePopup v-model="isOpen" :withCloseUI="false" :title="'發財金'">
        <template #content>
            <img src="@/assets/images/logo.png" alt="" />
        </template>
        <template #footer>
            <div class="flex justify-center">
                <button type="button">領取</button>
            </div>
        </template>
    </BasePopup>
</template>
