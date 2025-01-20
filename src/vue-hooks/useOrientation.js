import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { ref, computed, onMounted, onUnmounted } from 'vue';

export function useOrientation() {
    const isPortrait = ref(
        window.matchMedia('(orientation: portrait)').matches
    );
    const screenWidth = ref(window.innerWidth);
    const screenHeight = ref(window.innerHeight);

    const uStore = useUserInfoStore();
    const isMobile = computed(() => uStore.deviceType === 'mobile');
    // ✅ 設定 wrapper 的動態寬度與高度
    const wrapperClass = computed(() => {
        return isPortrait.value && !isMobile.value
            ? 'w-450 max-w-450' // 📱 直向模式，最大寬度 430px
            : 'w-full'; // 🖥️ 橫向模式，滿版
    });

    const updateBodyStyle = () => {
        document.body.style.overflowX = isPortrait.value ? 'auto' : 'hidden'; // 防止橫向滾動
        document.documentElement.style.overflowX = 'hidden'; // 避免滾動
    };

    // ✅ 更新方向與畫面尺寸
    const updateOrientation = () => {
        isPortrait.value = window.matchMedia('(orientation: portrait)').matches;
        screenWidth.value = window.innerWidth;
        screenHeight.value = window.innerHeight;
        updateBodyStyle(); // 更新 `body` 樣式
    };

    onMounted(() => {
        window.addEventListener('resize', updateOrientation);
    });

    onUnmounted(() => {
        window.removeEventListener('resize', updateOrientation);
    });

    return {
        isPortrait,
        wrapperClass,
        screenWidth,
        screenHeight
    };
}
