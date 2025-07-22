let playNowWindow = null;
export const openTGLoginWidget = () => {
    const url = 'play-now/telegram-login';
    const windowHeight = 450;
    const windowWidth = 450;
    const left = 300;
    const options = `menubar=1,resizable=1,width=${windowWidth},height=${windowHeight},top=300,left=${left}`;

    if (playNowWindow && !playNowWindow.closed) {
        // 如果視窗存在，直接聚焦
        playNowWindow.focus();
    } else {
        // 如果視窗不存在或已關閉，重新打開並保存引用
        playNowWindow = window.open(url, 'name=play-now', options);
    }
};
