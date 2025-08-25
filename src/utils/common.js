let playNowWindow = null;
export const openPlayNow = async () => {
    
    // 共用的追蹤事件處理
    const trackEvents = async (userProfile, isNew, utmParams) => {
        if (!import.meta.env.PROD) return;

        const userId = userProfile.userId || userProfile.id;

        // 登入追蹤
        await new Promise((resolve) => {
            useGtm().trackEvent({
                event: 'login',
                category: 'login',
                uid: userId
            });
            resolve();
        });

        fbq('track', 'InitiateCheckout',{});
    };

    try {    
        // 使用統一的追蹤事件處理
        await trackEvents(userProfile, res.data.data.is_new, utmParams);
    } catch (err) {
        console.error(err);
    }

    const isMobile = getUserDevice() === 'mobile';

    // 取得全部 utm 資料
    const utmParams = {
        utm_source: sessionStorage.getItem('utm_source'),
        utm_medium: sessionStorage.getItem('utm_medium'),
        utm_campaign: sessionStorage.getItem('utm_campaign'),
        utm_term: sessionStorage.getItem('utm_term'),
        utm_content: sessionStorage.getItem('utm_content'),
        utm_id: sessionStorage.getItem('utm_id'),
        club_code: sessionStorage.getItem('club_code') // 自訂參數
    };

    // 組合為 URL query string
    const queryParams = Object.entries(utmParams)
        .filter(([_, value]) => value) // 過濾 null/undefined
        .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
        .join('&');

    if (isMobile) {
        window.location.href = `https://liff.line.me/${import.meta.env.VITE_LIFF_ID}?${queryParams}`;
        return;
    }

    const url = '/play-now/login';
    const windowWidth = 450;
    const windowHeight = 900;
    const left = (screen.width - windowWidth) / 2;
    const options = `menubar=1,resizable=1,width=${windowWidth},height=${windowHeight},top=0,left=${left}`;

    if (playNowWindow && !playNowWindow.closed) {
        // 如果視窗存在，直接聚焦
        playNowWindow.focus();
    } else {
        // 如果視窗不存在或已關閉，重新打開並保存引用
        playNowWindow = window.open(url, 'name=play-now', options);
    }
};

export const getVIPImage = (vipLevel) => {
    const vipImageMap = {
        0: new URL('@/assets/images/play-now/vip/vip-00.webp', import.meta.url),
        1: new URL('@/assets/images/play-now/vip/vip-01.webp', import.meta.url),
        2: new URL('@/assets/images/play-now/vip/vip-02.webp', import.meta.url),
        3: new URL('@/assets/images/play-now/vip/vip-03.webp', import.meta.url),
        4: new URL('@/assets/images/play-now/vip/vip-04.webp', import.meta.url),
        5: new URL('@/assets/images/play-now/vip/vip-05.webp', import.meta.url),
        6: new URL('@/assets/images/play-now/vip/vip-06.webp', import.meta.url)
    };

    return vipImageMap[vipLevel];
};

export const formatWithCommas = (number, decimalPlaces = 2) => {
    const parsedNumber = parseFloat(number);

    if (isNaN(parsedNumber) || parsedNumber === 0) {
        return '0'; // 預設回傳 0
    }

    return parsedNumber.toLocaleString('en-US', {
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces
    });
};

export const getUserDevice = () => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;

    if (/android|iPhone|iPad|iPod/i.test(userAgent)) {
        return 'mobile'; // 手機
    }

    return 'desktop'; // 電腦
};

export const validateGiftPassword = (password) => {
    const passwordRegex = /^[A-Za-z0-9]{4,8}$/;
    return passwordRegex.test(password);
};

export const validateNickName = (nickName) => {
    // 檢查是否符合 2~6 個中文 或 2~12 個英數字
    const chineseRegex = /^[\u4e00-\u9fa5]{2,6}$/; // 2~6 個中文
    const alphanumericRegex = /^[a-zA-Z0-9]{2,12}$/; // 2~12 個英數字
    const mixedRegex = /^[\u4e00-\u9fa5a-zA-Z0-9]{2,12}$/; // 2~12 個中文或英數字

    return (
        chineseRegex.test(nickName) ||
        alphanumericRegex.test(nickName) ||
        mixedRegex.test(nickName)
    );
};

export const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};
