import { ref, defineAsyncComponent } from 'vue';
import { isSoundsOpen, alertSound } from '@/utils/soundsManager';

const isSystemError = ref(false);
const currentTitle = ref('');
const currentContent = ref(null);

const openSystemAlert = () => {
    if (isSoundsOpen.value) {
        alertSound.currentTime = 0;
        alertSound.play();
    }

    isSystemError.value = true;
    currentTitle.value = '系統提示';
    currentContent.value = defineAsyncComponent(
        () => import('@/components/feedback/PopupBoxContent/SystemAlert.vue')
    );
    // console.log('currentContent: ', currentContent);
};

export { isSystemError, currentTitle, currentContent, openSystemAlert };
