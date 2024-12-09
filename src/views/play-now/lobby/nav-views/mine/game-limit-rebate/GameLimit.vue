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

const showGameLimit = () => {
    showData.value = true;

    currentTitle.value = '10-1000';
    currentContent.value = defineAsyncComponent(
        () => import('./GameLimitContent.vue')
    );
};

onMounted(() => {
    emit('componentLoaded');
});
</script>

<template>
    <!-- 限紅按鈕 -->
    <div class="info-left flex justify-between items-start flex-row">
        <InfoCardBasic
            :title="`10-1000`"
            :subTitle="`（點擊查看）`"
            :imgUrl="IconMoney"
            :btnFn="showGameLimit"
        />
    </div>

    <!-- 限紅內容 -->
    <PopupBoxMidairSub
        :isOpen="showData"
        :titleComponent="currentTitle"
        :contentComponent="currentContent"
        @close="showData = false"
        :withCloseUI="true"
    />
</template>
