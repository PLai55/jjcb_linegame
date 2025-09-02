<script setup>
import BasePopup from '../BasePopup.vue';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { ref } from 'vue';
import { X } from 'lucide-vue-next';

const isOpen = defineModel();
const inputValue = ref('');
</script>
<template>
    <BasePopup :title="'溫馨提醒'" v-model="isOpen" @close="isOpen = false">
        <template #content>
            <div
                class="px-6 w-[90%] mx-auto text-center flex flex-col gap-2 justify-center"
            >
                <p class="text-[15px]">是否確定要退出公會？</p>

                <!-- 包一層 relative 容器 -->
                <div class="relative w-[80%] mx-auto">
                    <input
                        v-model="inputValue"
                        type="text"
                        class="w-full px-4 py-1 rounded-[100px] border border-[#8C533A] focus:outline-[#F16327] placeholder:text-center placeholder:font-semibold placeholder:text-[#999999] text-black"
                        placeholder="請輸入「退出公會」"
                    />
                    <X
                        v-if="inputValue"
                        class="absolute text-white bg-[#999999] rounded-full right-2 top-1/2 -translate-y-1/2 cursor-pointer w-[20px] h-[20px] p-0.5"
                        @click="inputValue = ''"
                    />
                </div>
            </div>
            <div class="flex flex-row my-4 justify-center gap-x-5">
                <ClubButton
                    type="delete"
                    text="取消"
                    size="sm"
                    @click="isOpen = false"
                />
                <ClubButton type="confirm" text="確認" size="sm" @click="" />
            </div>
        </template>
    </BasePopup>
</template>
