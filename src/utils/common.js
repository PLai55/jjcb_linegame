export const openPlayNow = () => {
    const url = '/play-now/login';
    const windowWidth = 450;
    const windowHeight = 900;
    const left = (screen.width - windowWidth) / 2;
    const options = `menubar=1,resizable=1,width=${windowWidth},height=${windowHeight},top=0,left=${left}`;
    window.open(url, 'name=play-now', options);
};

export const getVIPImage = (vipLevel) => {
    const vipImageMap = {
        0: new URL('@/assets/images/play-now/vip/vip-00.png', import.meta.url),
        1: new URL('@/assets/images/play-now/vip/vip-01.png', import.meta.url),
        2: new URL('@/assets/images/play-now/vip/vip-02.png', import.meta.url),
        3: new URL('@/assets/images/play-now/vip/vip-03.png', import.meta.url),
        4: new URL('@/assets/images/play-now/vip/vip-04.png', import.meta.url),
        5: new URL('@/assets/images/play-now/vip/vip-05.png', import.meta.url),
        6: new URL('@/assets/images/play-now/vip/vip-06.png', import.meta.url)
    };

    return vipImageMap[vipLevel];
};

export const formatWithCommas = (number, decimalPlaces = 2) => {
    const parsedNumber = parseFloat(number);

    if (isNaN(parsedNumber)) {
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
