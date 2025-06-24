export function useUTMSource() {
    const updateUTMSource = () => {
        localStorage.removeItem('utm_source');

        const urlParams = new URLSearchParams(window.location.search);
        urlParams.forEach((value, key) => {
            sessionStorage.setItem(key, value);
        });

        const liffState = urlParams.get('liff.state');
        if (liffState) {
            const decodedState = decodeURIComponent(liffState); // 轉換 "?utm_source=x"
            const stateParams = new URLSearchParams(decodedState);

            stateParams.forEach((value, key) => {
                sessionStorage.setItem(key, value);
            });
        }
    };

    return {
        updateUTMSource
    };
}
