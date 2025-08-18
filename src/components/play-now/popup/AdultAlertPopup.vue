<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import { useLocalStorage } from '@/composables/useLocalStorage';
import { Check } from 'lucide-vue-next';
import { inject, ref } from 'vue';

const closePopup = inject('closeAdultAlert');
const isChecked = ref(false);

const isAdultSaveLocal = () => {
    if (!isChecked.value) {
        useLocalStorage.delete('is_adult');
    }
};

const handleAdultAnswer = (value) => {
    if (isChecked.value) {
        const { data: isAdult } = useLocalStorage('is_adult', null); // 確保 isAdult 的值是最新的
        isAdult.value = value;
    }

    if (!value) {
        window.close();
    }
    closePopup();
};
</script>

<template>
    <div
        class="w-full flex justify-center items-center flex-col pt-[150px] pb-4 px-6 text-[#333333]"
    >
        <img src="@/assets/images/18.webp" alt="" class="w-16 h-16" />
        <p class="mt-6 text-[#333333]">
            提醒 :
            本網站服務於遊戲軟體分級為限制級，使用本服務前請確認您已滿18歲。
        </p>
        <div
            class="w-full flex justify-center items-center gap-x-5 flex-row mt-6"
        >
            <GenericBtn
                :size="`small`"
                :text="`未滿18歲`"
                :color="`newRed`"
                :is-border-exist="true"
                :btnFn="() => handleAdultAnswer(false)"
            />
            <GenericBtn
                :size="`small`"
                :text="`已滿18歲`"
                :color="`newLightGreen`"
                :is-border-exist="true"
                :btnFn="() => handleAdultAnswer(true)"
            />
        </div>
        <div class="flex justify-center items-center flex-row mt-6">
            <div class="btn-check">
                <label for="no-show" class="checkbox-item">
                    <input
                        id="no-show"
                        name="no-show"
                        type="checkbox"
                        value="false"
                        v-model="isChecked"
                        @change="isAdultSaveLocal"
                    />
                    <span class="checkmark">
                        <Check class="check-icon" />
                    </span>
                </label>
            </div>
            <div>不再顯示</div>
        </div>
    </div>
</template>

<style scoped>
.btn-check {
    width: 16px;
    height: 16px;
    margin-right: 16px;
    position: relative;
    display: flex;
    align-items: center;
}

.checkbox-item {
    display: flex;
    align-items: center;
    cursor: pointer;
}

.checkbox-item input {
    position: absolute;
    opacity: 0;
    cursor: pointer;
    width: 16px;
    height: 16px;
}

.checkbox-item .checkmark {
    display: inline-block;
    width: 16px;
    height: 16px;
    background-color: #fff8e4;
    border: 1px solid #cdc2a2;
    border-radius: 4px;
    position: relative;
    margin-right: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.check-icon {
    display: none;
    width: 12px;
    height: 12px;
    color: white;
}

.checkbox-item input:checked + .checkmark {
    background-color: #f4b63f;
    border: 1px solid #f4b63f;
    box-shadow: 0 4px 8px 0 rgba(255, 192, 97, 0.24);
}

.checkbox-item input:checked + .checkmark .check-icon {
    display: block;
}
</style>
