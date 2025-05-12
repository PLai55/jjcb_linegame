<script setup>
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
</script>

<template>
    <BasePopup :title="'存取確認'">
        <template #content>
            <div class="flex items-center gap-3 bg-white rounded-md p-2 mb-3">
                <div>
                    <img
                        class="w-[30px]"
                        src="@/assets/images/play-now/goldIcon.webp"
                        alt=""
                    />
                </div>
                <div>
                    <div class="text-[#FFC100]">公會金庫累積金幣</div>
                    <div class="text-[#000000] font-bold"></div>
                </div>
            </div>
        </template>
    </BasePopup>
</template>

<style></style>
