export const openPlayNow = () => {
    const url = '/play-now/login';
    const windowWidth = 430;
    const windowHeight = 900;
    const left = (screen.width - windowWidth) / 2;
    const options = `menubar=1,resizable=1,width=${windowWidth},height=${windowHeight},top=0,left=${left}`;
    window.open(url, '_blank', options);
};

export const getVIPImage = (vipLevel) => {
    console.log(vipLevel);
    const vipImageMap = {
        1: new URL('@/assets/images/play-now/vip/vip-01.png', import.meta.url),
        2: new URL('@/assets/images/play-now/vip/vip-02.png', import.meta.url),
        3: new URL('@/assets/images/play-now/vip/vip-03.png', import.meta.url),
        4: new URL('@/assets/images/play-now/vip/vip-04.png', import.meta.url),
        5: new URL('@/assets/images/play-now/vip/vip-05.png', import.meta.url),
        6: new URL('@/assets/images/play-now/vip/vip-06.png', import.meta.url)
    };

    return vipImageMap[vipLevel];
};

export const formatWithCommas = (number) => {
    return number.toLocaleString('en-US');
};
