<script setup>
import { editinfo } from '@/api/club';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { ref } from 'vue';
import { defineEmits } from 'vue';
const emit = defineEmits(['updateIntro', 'update:modelValue']);

import { X } from 'lucide-vue-next';
const guildIntroInput = ref('');
const confirmGuildIntro = async () => {
    const payload = { info: guildIntroInput.value };
    const res = await editinfo(payload);
    // console.log('api回傳', res);

    emit('updateIntro', guildIntroInput.value);

    emit('update:modelValue', false);
};

// function confirmGuildIntro() {
//     emit('updateIntro', guildIntroInput.value);

//     emit('update:modelValue', false);
// }

function handleInput(e) {
    if (e.target.value.length > 50) {
        e.target.value = e.target.value.slice(0, 50);
        guildIntroInput.value = e.target.value;
    }
}

function ClearInput() {
    guildIntroInput.value = '';
}
</script>

<template>
    <BasePopup :title="'編輯公會簡介'">
        <template #content>
            <div class="flex justify-center mb-2 relative">
                <textarea
                    name=""
                    id=""
                    style="
                        resize: none;
                        text-align: center;
                        height: 130px;
                        border-radius: 10px;
                    "
                    placeholder="請輸入新簡介"
                    v-model="guildIntroInput"
                    @input="handleInput"
                    class="pt-2"
                ></textarea>
                <X
                    class="absolute right-[23%] text-[#fff] bg-[#6C727F] rounded-full cursor-pointer top-[5px]"
                    @click="ClearInput"
                />
            </div>
            <div class="text-center text-[white] m-3">最多50個中文字</div>
            <div class="text-center m-2" @click="confirmGuildIntro">
                <div
                    class="text-[14px] bg-[#5BC699] text-[#fff] px-6 py-2 rounded-[70px] cursor-pointer inline-block relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px]"
                >
                    確定
                </div>
            </div>
        </template>
    </BasePopup>
</template>
