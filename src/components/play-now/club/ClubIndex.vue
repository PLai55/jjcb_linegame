<script setup>
import Loading from '@/components/feedback/Loading';
import ClubRules from '@/components/play-now/club/ClubRules.vue';
import MyClub from '@/components/play-now/club/MyClub.vue';
import AllClubsList from '@/components/play-now/club/AllClubsList.vue';
import { useLoading } from '@/composables/useLoading';
import { isSoundsOpen, subMenuBtnSound } from '@/utils/soundsManager';
import { onMounted, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { useReminderPopup } from '@/composables/useReminderPopup';

const { updateUserInformation } = useUserInfoStore();
const { hasClub } = storeToRefs(useUserInfoStore());
const { showReminder } = useReminderPopup();
const emit = defineEmits([
    'componentLoaded',
    'openPopupMidair',
    'getActivedTab',
    'close'
]);
// 當前選擇的 Tab
const props = defineProps({
    activeTabProp: Number,
    updateTitle: Function,
    openPopup: Function,
    navigateToPage: Function,
    setReturnable: Function
});
const { isLoaded, registerChild, setChildLoaded } = useLoading('club', emit);
const loading = ref(true);
defineOptions({
    inheritAttrs: false
});

const handleActivedTab = async (activedTab) => {
    emit('getActivedTab', activedTab);
};
const openPopupMidair = (title, component) => {
    emit('openPopupMidair', title, component, props);
};

const activeTab = ref(props.activeTabProp);

const updateUserInfo = async () => {
    try {
        await updateUserInformation();
    } catch (err) {
        console.error(err);
    }
};

// 待all club component完成後測試
const register = (tabNumber) => {
    switch (tabNumber) {
        case 0:
            registerChild('MyClub');
            break;
        case 1:
            registerChild('AllClubsList');
            break;
        case 2:
            registerChild('ClubRules');
            break;
    }
};

watch(
    () => props.activeTabProp,
    async (newVal) => {
        // 播放按鈕音效
        if (isSoundsOpen.value) {
            subMenuBtnSound.currentTime = 0;
            subMenuBtnSound.play();
        }
        if (!hasClub.value && newVal === 0) {
            try {
                await showReminder('尚未加入公會');
            } catch (err) {
                console.error(err);
            } finally {
                handleActivedTab(1);
            }
            return;
        }
        // 切換頁籤時，一律先顯示 Loading 動畫
        loading.value = true;
        // 根據 tab 註冊
        register(newVal);

        activeTab.value = newVal;

        // 加載完成，立即隱藏 Loading 動畫
        if (isLoaded.value) {
            setTimeout(() => {
                loading.value = false;
            }, 500);
        }
    }
);

watch(isLoaded, (newValue) => {
    if (newValue) {
        setTimeout(() => {
            loading.value = false;
        }, 700); // 強制顯示 Loading 動畫，至少播放 700 毫秒
    }
});

onMounted(async () => {
    await handleActivedTab();
    register(props.activeTabProp);
});
</script>

<template>
    <div
        class="club-info-wrapper max-w-430 mx-auto"
        :class="{ 'pt-[2.5rem]': activeTab !== 1, 'pt-4': activeTab === 1 }"
    >
        <div v-if="activeTab === 0">
            <MyClub
                @componentLoaded="setChildLoaded('MyClub')"
                @openPopupMidair="openPopupMidair"
                @close="
                    () => {
                        updateUserInfo();
                        emit('close');
                    }
                "
            />
        </div>
        <div v-else-if="activeTab === 1">
            <AllClubsList
                @componentLoaded="setChildLoaded('AllClubsList')"
                @openPopupMidair="openPopupMidair"
                @close="
                    () => {
                        updateUserInfo();
                        emit('close');
                    }
                "
            />
        </div>
        <div v-else class="mt-4">
            <ClubRules
                @componentLoaded="setChildLoaded('ClubRules')"
                @openPopupMidair="openPopupMidair"
            />
        </div>
    </div>

    <Loading v-if="loading" />
</template>
<style scoped>
.club-info-wrapper {
    position: relative;
    &::after {
        content: '';
        border-radius: 16px;
        width: 75%;
        height: 2px;
        position: absolute;
        top: 0px;
        left: 50%;
        transform: translateX(-50%);
        background-image: linear-gradient(
            to right,
            #d3c89700,
            #c19b87,
            #fffae200
        );
    }
}
</style>
