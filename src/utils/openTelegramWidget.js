export function TGLoginWidget() {
    let LoginWindow = null;
    const openWidget = () => {
        const url = 'play-now/telegram-login';
        const windowHeight = 450;
        const windowWidth = 450;
        const left = (screen.width - windowWidth) / 2;
        const options = `menubar=1,resizable=1,width=${windowWidth},height=${windowHeight},top=300,left=${left}`;

        if (LoginWindow && !LoginWindow.closed) {
            // 如果視窗存在，直接聚焦
            LoginWindow.focus();
        } else {
            // 如果視窗不存在或已關閉，重新打開並保存引用
            LoginWindow = window.open(url, 'name=play-now', options);
        }
    };
    const closeWidget = () => {
        LoginWindow.close();
    };
    return {
        openWidget,
        closeWidget
    };
}
