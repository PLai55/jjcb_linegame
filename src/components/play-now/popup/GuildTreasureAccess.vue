<script setup>
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { ref } from 'vue';
import { X } from 'lucide-vue-next';
const currentTab = ref('withdraw');

const TreasureInput = ref('');

function ClearInput() {
    TreasureInput.value = '';
}
</script>

<template>
    <BasePopup :title="'金庫存取'">
        <template #content>
            <div class="px-6">
                <div class="flex gap-4 mb-4 justify-center">
                    <button
                        :class="
                            currentTab === 'withdraw'
                                ? 'bg-[#3E3543]'
                                : 'bg-[#8B60A6]'
                        "
                        class="px-[10px] py-[5px] rounded-[100px] w-[50%] text-white btn-shadow-inset-soft"
                        @click="currentTab = 'withdraw'"
                    >
                        提領
                    </button>
                    <button
                        :class="
                            currentTab === 'deposit'
                                ? 'bg-[#3E3543]'
                                : 'bg-[#8B60A6]'
                        "
                        class="px-[10px] py-[5px] rounded-[100px] w-[50%] text-white btn-shadow-inset-soft"
                        @click="currentTab = 'deposit'"
                    >
                        存入
                    </button>
                </div>

                <div v-show="currentTab === 'withdraw'">
                    <div
                        class="flex items-center gap-3 bg-white rounded-md p-2 mb-3"
                    >
                        <div>
                            <img
                                class="w-[30px]"
                                src="@/assets/images/play-now/goldIcon.webp"
                                alt=""
                            />
                        </div>
                        <div>
                            <div class="text-[#FFC100]">公會金庫累積金幣</div>
                            <div class="text-[#000000] font-bold">
                                3,200,000.00
                            </div>
                        </div>
                    </div>
                    <div class="flex justify-center mb-3">
                        <div class="relative w-[90%]">
                            <input
                                v-model="TreasureInput"
                                type="text"
                                placeholder="請輸入提領金額"
                                style="
                                    height: 35px;
                                    text-align: center;
                                    border-radius: 10px;
                                    width: 100%;
                                "
                            />
                            <X
                                class="absolute right-[3%] text-[#fff] bg-[#6C727F] rounded-full cursor-pointer top-[50%] transform -translate-y-1/2"
                                @click="ClearInput"
                            />
                        </div>
                    </div>
                    <div>
                        <div class="text-white text-center">金庫需預留10萬</div>
                        <div class="text-white text-center">最多提領金額為</div>
                        <div class="text-white text-center">3,100,000.00</div>
                    </div>
                    <div class="flex justify-center my-2">
                        <div
                            class="text-[14px] bg-[#5BC699] text-white text-center py-[5px] px-[15px] rounded-[70px] cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px] w-[90px]"
                        >
                            確定
                        </div>
                    </div>
                </div>

                <div v-show="currentTab === 'deposit'">
                    <div
                        class="flex items-center gap-3 bg-white rounded-md p-2 mb-3"
                    >
                        <div>
                            <img
                                class="w-[30px]"
                                src="@/assets/images/play-now/goldIcon.webp"
                                alt=""
                            />
                        </div>
                        <div>
                            <div class="text-[#FFC100]">遊戲幣餘額</div>
                            <div class="text-[#000000] font-bold">
                                3,200,000.00
                            </div>
                        </div>
                    </div>
                    <div
                        class="flex items-center gap-3 bg-white rounded-md p-2 mb-3"
                    >
                        <div>
                            <img
                                class="w-[30px]"
                                src="@/assets/images/play-now/goldIcon.webp"
                                alt=""
                            />
                        </div>
                        <div>
                            <div class="text-[#FFC100]">公會金庫累積金幣</div>
                            <div class="text-[#000000] font-bold">
                                3,200,000.00
                            </div>
                        </div>
                    </div>
                    <div class="flex justify-center mb-3">
                        <div class="relative w-[90%]">
                            <input
                                v-model="TreasureInput"
                                type="text"
                                placeholder="請輸入存入金額"
                                style="
                                    height: 35px;
                                    text-align: center;
                                    border-radius: 10px;
                                    width: 100%;
                                "
                            />
                            <X
                                class="absolute right-[3%] text-[#fff] bg-[#6C727F] rounded-full cursor-pointer top-[50%] transform -translate-y-1/2"
                                @click="ClearInput"
                            />
                        </div>
                    </div>
                    <div class="flex justify-center my-2">
                        <div
                            class="text-[14px] bg-[#5BC699] text-white text-center py-[5px] px-[15px] rounded-[70px] cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px] w-[90px]"
                        >
                            確定
                        </div>
                    </div>
                </div>
            </div>
        </template>
    </BasePopup>
</template>

<style>
.btn-shadow-inset-soft {
    box-shadow:
        inset 2px 2px 2px 0 rgba(0, 0, 0, 0.167),
        inset -2px -2px 2px 0 rgba(255, 255, 255, 0.2);
}
</style>
