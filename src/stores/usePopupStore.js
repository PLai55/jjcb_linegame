import { defineStore } from 'pinia';
import { ref } from 'vue';

export const usePopupStore = defineStore('popup', () => {
    const popupQueue = ref([]);

    const activePopup = ref(null);

    const registerPopup = (id) => {
        if (!popupQueue.value.includes(id)) {
            popupQueue.value.push(id);
        }

        if (activePopup.value === null) {
            activateNextPopup();
        }
    };

    const removePopup = (id) => {
        // 從佇列中移除這個 ID
        const index = popupQueue.value.indexOf(id);
        if (index > -1) {
            popupQueue.value.splice(index, 1);
        }

        // 如果被移除的彈窗是當前活躍的彈窗
        if (activePopup.value === id) {
            activePopup.value = null; // 清除當前活躍彈窗
            activateNextPopup(); // 嘗試激活佇列中的下一個彈窗
        }
    };

    const activateNextPopup = () => {
        if (popupQueue.value.length > 0) {
            // 設置佇列中的第一個彈窗為活躍彈窗
            activePopup.value = popupQueue.value[0];
        } else {
            // 如果佇列為空，則沒有活躍彈窗
            activePopup.value = null;
        }
    };

    const closeAll = () => {
        popupQueue.value = []; // 清空佇列
        activePopup.value = null; // 清除活躍彈窗
    };
    return {
        popupQueue,
        activePopup,
        registerPopup,
        removePopup,
        closeAll
    };
});
