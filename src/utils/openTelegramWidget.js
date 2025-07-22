import router from '@/router';
let LoginWindow = null;
export function TGLoginWidget() {
    const openWidget = () => {
        const currentUrl = new URL(window.location.href).href.toString();
        console.log(currentUrl);
        let url;
        if (currentUrl.includes('play-now')) {
            url = 'telegram-login';
            localStorage.setItem('isPlayNow', true);
            console.log(localStorage.getItem('isPlayNow'));
        } else {
            url = 'telegram-login';
            localStorage.setItem('isPlayNow', false);
            console.log(localStorage.getItem('isPlayNow'));
        }
        const windowHeight = 450;
        const windowWidth = 450;
        const left = (screen.width - windowWidth) / 2;
        const top = (screen.height - windowHeight) / 2;
        const options = `menubar=0,toolbar=0,resizable=1,scrollbars=1,width=${windowWidth},height=${windowHeight},top=${top},left=${left}`;

        if (LoginWindow && !LoginWindow.closed) {
            LoginWindow.focus();
        } else {
            LoginWindow = window.open(url, 'play-now', options);

            // 若開啟失敗（可能被瀏覽器阻擋），避免後續錯誤
            if (!LoginWindow) {
                console.warn('無法開啟登入視窗');
            }
        }
    };

    const closeWidget = () => {
        if (LoginWindow && !LoginWindow.closed) {
            LoginWindow.close();
            LoginWindow = null;
        }
    };

    return {
        openWidget,
        closeWidget
    };
}
