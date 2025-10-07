import { computed, provide, reactive, ref, shallowRef } from 'vue';

export function usePopupManager() {
    // PopupBox 相關狀態
    const showPopup = ref(false);
    const currentTitle = ref(null);
    const currentTitleText = ref(null);
    const setReturnable = ref(false);
    const currentContent = shallowRef(null);
    const currentPageData = ref(null);
    const pageStack = ref([]); // 用來追蹤 PopupBox 的頁面堆疊
    const activeIndex = ref(0);
    const isPlatinumVersion = ref(false);
    const previousActivedTab = ref(0);

    // PopupBoxMidair 相關狀態
    const showPopupMidair = ref(false);
    const midairCurrentTitle = ref(null);
    const midairCurrentContent = shallowRef(null);
    const midairCurrentProps = ref(null);

    // 計算當前層級
    const currentLevel = computed(() => {
        if (pageStack.value.length === 0) return 1;
        return pageStack.value[pageStack.value.length - 1].level;
    });

    // 更新標題
    function updateTitle(newTitle) {
        currentTitle.value = newTitle;
    }

    // 設置可返回狀態
    function setReturnableStatus(bool) {
        setReturnable.value = bool;
    }

    // 開啟 PopupBox
    function openPopup(item) {
        // 清空 PopupBox 的頁面堆疊並加入第一頁
        pageStack.value = [
            {
                title: item.title,
                titleText: item.titleText,
                content: item.content,
                defaultActiveIndex: item.defaultActiveIndex,
                level: 1, // 第一層 (PopupBox 第一頁)
                isPlatinumVersion: item.isPlatinumVersion
            }
        ];

        currentTitleText.value = item.titleText;
        currentTitle.value = item.title;
        currentContent.value = item.content;
        isPlatinumVersion.value = item.isPlatinumVersion;

        if (
            Array.isArray(item.title) &&
            item.defaultActiveIndex !== undefined
        ) {
            activeIndex.value = item.defaultActiveIndex;
        } else {
            activeIndex.value = 0;
        }

        showPopup.value = true;
    }

    // 處理 PopupBox 的頁面導航
    function navigateToPage(pageInfo, previousIsOneOff = false) {
        previousActivedTab.value = pageInfo.previousActivedTab;
        const currentLevel =
            pageStack.value.length > 0
                ? pageStack.value[pageStack.value.length - 1].level
                : 0;
        // 判斷前一頁面是否為一次性頁面，若是從pageStack中移除
        if (previousIsOneOff) pageStack.value.pop();
        pageStack.value.push({
            ...pageInfo,
            level: previousIsOneOff ? currentLevel : currentLevel + 1 // 若前一頁面為一次性，currentLevel不變; 若非則新頁面的層級為當前層級 + 1
        });
        currentTitleText.value = pageInfo.titleText;
        currentTitle.value = pageInfo.title;
        currentContent.value = pageInfo.content;
        if (pageInfo.pageData) {
            currentPageData.value = pageInfo.pageData;
        }

        if (
            Array.isArray(pageInfo.title) &&
            pageInfo.defaultActiveIndex !== undefined
        ) {
            activeIndex.value = pageInfo.defaultActiveIndex;
        } else {
            activeIndex.value = 0;
        }
    }

    // 處理返回
    function handleBack() {
        // 如果堆疊中有多於一頁
        if (pageStack.value.length > 1) {
            // 移除當前頁面
            pageStack.value.pop();
            // 獲取上一頁的信息
            const previousPage = pageStack.value[pageStack.value.length - 1];

            // 更新顯示內容
            currentTitleText.value = previousPage.titleText;
            currentTitle.value = previousPage.title;
            currentContent.value = previousPage.content;

            if (
                Array.isArray(previousPage.title) &&
                previousPage.defaultActiveIndex !== undefined
            ) {
                activeIndex.value = previousPage.defaultActiveIndex;
            } else {
                activeIndex.value = previousActivedTab.value;
            }
        }
        // } else {
        //     // 如果只有一頁，則關閉整個 PopupBox
        //     showPopup.value = false;
        // }
    }

    // 開啟 PopupBoxMidair
    function openPopupMidair(title, content, props) {
        midairCurrentTitle.value = title;
        midairCurrentContent.value = content;
        midairCurrentProps.value = props;
        showPopupMidair.value = true;
    }

    // 關閉 PopupBox
    function closePopup() {
        showPopup.value = false;
        currentPageData.value = null;
    }

    // 關閉 PopupBoxMidair
    function closePopupMidair() {
        showPopupMidair.value = false;
    }

    // PopupBox 的 props
    const popupBoxProps = computed(() => ({
        isOpen: showPopup.value,
        titleComponent: currentTitle.value,
        contentComponent: currentContent.value,
        title: currentTitleText.value,
        returnable: setReturnable.value,
        activeTab: activeIndex.value,
        currentLevel: currentLevel.value,
        updateTitle: updateTitle,
        openPopup: openPopup,
        navigateToPage: navigateToPage,
        onBack: handleBack,
        setReturnable: setReturnableStatus,
        pageData: currentPageData.value,
        isPlatinumVersion: isPlatinumVersion.value
    }));

    // PopupBoxMidair 的 props
    const popupMidairProps = computed(() => ({
        isOpen: showPopupMidair.value,
        titleComponent: midairCurrentTitle.value,
        contentComponent: midairCurrentContent.value,
        contentProps: midairCurrentProps.value
    }));

    // 提供給子組件的 API
    function provideToChildren() {
        const childrenAPI = {
            openPopup,
            navigateToPage,
            openPopupMidair,
            updateTitle,
            setReturnable: setReturnableStatus,
            onBack: handleBack
        };
        provide('popupManager', childrenAPI);
    }

    return {
        // 狀態
        showPopup,
        showPopupMidair,
        currentLevel,

        // 方法
        openPopup,
        navigateToPage,
        openPopupMidair,
        updateTitle,
        setReturnableStatus,
        handleBack,
        closePopup,
        closePopupMidair,

        // 組件 props
        popupBoxProps,
        popupMidairProps,

        // Provide 功能
        provideToChildren
    };
}
