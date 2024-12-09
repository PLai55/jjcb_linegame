<script setup>
import { ref, shallowRef, defineAsyncComponent, onMounted } from 'vue';
import InfoCardBasic from '@/components/data-display/InfoCardBasic';
import IconMoney from '@/assets/images/play-now/icon-money.png';
import PopupBoxMidairSub from '@/components/feedback/PopupBoxMidairSub';
import { useLoading } from '@/vue-hooks/useLoading';

const emit = defineEmits(['componentLoaded']);
const { isLoaded } = useLoading('gameLimit', emit);

const showData = ref(false);
const currentTitle = ref(null);
const currentContent = shallowRef(null);

const showGameRebate = () => {
    showData.value = true;

    currentTitle.value = '退水詳情';
    currentContent.value = defineAsyncComponent(
        () => import('./GameRebateContent.vue')
    );
};

onMounted(() => {
    emit('componentLoaded');
});
</script>

<template>
    <!-- 退水按鈕 -->
    <div class="flex justify-between items-start flex-row mt-[12px]">
        <InfoCardBasic
            :title="`退水詳情`"
            :subTitle="`（點擊查看）`"
            :imgUrl="IconMoney"
            :btnFn="showGameRebate"
        />
    </div>

    <!-- 退水內容 -->
    <PopupBoxMidairSub
        :isOpen="showData"
        :titleComponent="currentTitle"
        :contentComponent="currentContent"
        @close="showData = false"
        :withCloseUI="true"
    />
</template>

<style scoped></style>
