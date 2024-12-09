<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import { ChevronDown, ChevronUp } from 'lucide-vue-next';
import { ref } from 'vue';

const props = defineProps({
    title: [String, Number],
    subTitle: String,
    imgUrl: String,
    btnFn: Function,
    withBtn: {
        type: Boolean,
        default: true
    },
    withIcon: {
        type: Boolean,
        default: true
    },
    titleReverse: {
        type: Boolean,
        default: false
    },
    isAccordion: {
        type: Boolean,
        default: false
    },
    accordionDown: Function,
    moreContent: {
        type: Object,
        default: null
    },
    moreContentProps: Object
});

const isAccordionOpen = ref(false);
const openAccordion = () => {
    isAccordionOpen.value = true;
    props.accordionDown();
};
const closeAccordion = () => {
    isAccordionOpen.value = false;
};
</script>

<template>
    <div
        class="info-card-basic w-full h-fit rounded-2xl border-[4px] border-[#fafafa] flex justify-center items-center flex-col"
    >
        <!-- 主卡片 -->
        <div
            class="w-full h-fit flex justify-center items-center flex-row px-[8px] py-[8px]"
        >
            <!-- Left Area -->
            <div v-if="withIcon" class="w-[20%]">
                <img :src="imgUrl" alt="" class="w-[40px] h-[40px] mt-[10px]" />
            </div>

            <!-- Center Area -->
            <div
                :class="`w-[${withIcon && withBtn ? '30%' : '100%'}] pt-[8px] flex justify-center items-center flex-row`"
            >
                <div v-if="titleReverse">
                    <div
                        class="sub-title w-full text-[#452201] text-[14px] font-extrabold left-0 text-left font-stretch-90"
                    >
                        {{ subTitle }}
                    </div>
                    <div
                        class="title w-full text-[#452201] text-[20px] font-extrabold left-0 text-left flex justify-between items-start flex-row font-stretch-90"
                    >
                        {{ title }}
                    </div>
                </div>

                <div v-else>
                    <div
                        class="title w-full text-[#452201] text-[20px] font-extrabold left-0 text-left flex justify-between items-start flex-row font-stretch-90"
                    >
                        {{ title }}
                    </div>
                    <div
                        class="sub-title w-full text-[#452201] text-[14px] font-extrabold left-0 text-left font-stretch-90"
                    >
                        {{ subTitle }}
                    </div>
                </div>

                <ChevronDown
                    v-if="isAccordion && !isAccordionOpen"
                    class="ml-[12px]"
                    @click="openAccordion"
                />

                <ChevronUp
                    v-if="isAccordion && isAccordionOpen"
                    class="ml-[12px]"
                    @click="closeAccordion"
                />
            </div>

            <!-- Right Area -->
            <div
                v-if="withBtn"
                class="w-[50%] flex justify-between items-start flex-row"
            >
                <GenericBtn
                    :size="`small`"
                    :text="`查看詳情`"
                    :color="`green`"
                    :btnFn="btnFn"
                    class="mt-[4px] ml-[12px]"
                />
            </div>
        </div>

        <!-- Accordion 卡片展開內容 -->
        <div v-if="isAccordion && isAccordionOpen" class="w-full pb-[12px]">
            <component :is="moreContent" v-bind="moreContentProps" />
        </div>
    </div>
</template>

<style scoped>
.info-card-basic {
    background-image: linear-gradient(to bottom, #fbc323, #fde397);
    box-shadow: 0 8px 16px 0 rgba(127, 63, 2, 0.32);

    .sub-title {
        text-shadow: 1px 1px 0 rgba(255, 255, 255, 0.48);
    }

    .title {
        text-shadow: 1px 1px 0 rgba(255, 255, 255, 0.48);
    }
}
</style>
