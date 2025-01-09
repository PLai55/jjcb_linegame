export const openPlayNow = () => {
    const url = '/play-now/login';
    const windowWidth = 430;
    const windowHeight = 900;
    const left = (screen.width - windowWidth) / 2;
    const options = `menubar=1,resizable=1,width=${windowWidth},height=${windowHeight},top=0,left=${left}`;
    window.open(url, '_blank', options);
};
