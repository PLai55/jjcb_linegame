<script setup>
import { isSoundsOpen, normalBtnSound, setSound } from '@/utils/soundsManager';
import BasePopup from './BasePopup.vue';
import { Check } from 'lucide-vue-next';
import { onMounted, ref, watch } from 'vue';

const emit = defineEmits(['closed']);
const props = defineProps({
    ADsList: Array,
    currentDate: Object
});
const isOpen = defineModel();
const ADs = ref([]);
const selectedAD = ref(null);
const currentADIndex = ref(0);
const isChecked = ref(false);

const handleChangeADContent = (closePopupFn) => {
    if (currentADIndex.value >= ADs.value.length - 1) {
        closePopupFn();
        return;
    }
    currentADIndex.value++;
    selectedAD.value = ADs.value[currentADIndex.value];
};
const handleCheckNoShowAD = () => {
    props.currentDate.noShow = isChecked.value;
    localStorage.setItem('noShowAD', JSON.stringify(props.currentDate));
};

watch(() => isChecked.value, handleCheckNoShowAD);

onMounted(async () => {
    ADs.value = props.ADsList;
    selectedAD.value = ADs.value[currentADIndex.value];
});
</script>
<template>
    <BasePopup
        v-model="isOpen"
        :with-close-UI="true"
        :is-mask-closable="false"
        :is-a-d-popup="true"
        :customizedfn="handleChangeADContent"
        @afterLeave="emit('closed')"
    >
        <template #content>
            <div
                class="mx-auto flex flex-col gap-y-3 justify-center"
                v-if="selectedAD"
            >
                <div class="max-h-[400px] text-center">
                    <img
                        class="h-full mx-auto"
                        :src="selectedAD.pic"
                        :alt="`${selectedAD.name}的圖片`"
                    />
                </div>
                <div class="w-full">
                    <a
                        :href="selectedAD.link"
                        target="_blank"
                        class="go-see-more-btn"
                        @click="
                            () => {
                                setSound(normalBtnSound, isSoundsOpen);
                            }
                        "
                    >
                        前往活動
                    </a>
                </div>
                <div
                    v-if="currentADIndex === ADs.length - 1"
                    class="w-full text-center"
                >
                    <label
                        for="no-show-AD"
                        class="text-[#FFFDF6] cursor-pointer font-extrabold text-shadow-sm relative w-[160px] inline-block"
                    >
                        <check
                            v-if="isChecked"
                            color="#09b400"
                            class="h-10 w-10 absolute top-[50%] -translate-y-[50%] -left-[3%] z-20"
                        />
                        <input
                            type="checkbox"
                            v-model="isChecked"
                            id="no-show-AD"
                            class="mr-1 opacity-0"
                        />
                        今日不要再出現 !
                    </label>
                </div>
            </div>
        </template>
    </BasePopup>
</template>
<style scoped>
.go-see-more-btn {
    color: #fff; /* 白色文字 */
    font-weight: 900;
    text-align: center;
    text-shadow:
        -1px -1px 0 #ff6600,
        1px -1px 0 #ff6600,
        -1px 1px 0 #ff6600,
        1px 1px 0 #ff6600; /* 四向描邊 */
    width: 150px;
    padding: 15px 30px;
    display: block;
    margin: 0 auto;
    border-radius: 100px;
    color: white;
    background-image: linear-gradient(to right, #ff5151, #ff2d2d, #ff0000);
    position: relative;
    &::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        border-radius: 100px;
        width: 100%;
        height: 100%;
        border: 3px solid #fff;
    }
    &::before {
        content: '';
        position: absolute;
        top: 3px;
        left: 3px;
        border-radius: 100px;
        width: calc(100% - 6px);
        height: calc(100% - 6px);
        border: 4px solid #ff5151;
    }
}

#no-show-AD {
    position: relative;
    opacity: 1;
    &::before {
        content: '';
        position: absolute;
        top: 50%;
        left: -10px;
        transform: translateY(-50%);
        width: 25px;
        height: 25px;
        border-radius: 4px;
        background-color: #fbf9e9;
        box-shadow: 1px 2px 6px 1px #707073;
        cursor: pointer;
    }
}
</style>
