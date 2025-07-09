export function useUTMSource() {
    const updateUTMSource = () => {
        // localStorage.removeItem('utm_source');
        // 先清除舊的 UTM 參數
        const utmKeys = [
            'utm_source',
            'utm_medium',
            'utm_campaign',
            'utm_term',
            'utm_content',
            'utm_id',
            'club_code' // 你的自訂欄位
        ];

        utmKeys.forEach(key => localStorage.removeItem(key));

        const urlParams = new URLSearchParams(window.location.search);
        // urlParams.forEach((value, key) => {
        //     sessionStorage.setItem(key, value);
        // });
        utmKeys.forEach(key => {
            const value = urlParams.get(key);
            if (value) sessionStorage.setItem(key, value);
        });

        const liffState = urlParams.get('liff.state');
        if (liffState) {
            const decodedState = decodeURIComponent(liffState); // 轉換 "?utm_source=x"
            const stateParams = new URLSearchParams(decodedState);

            // stateParams.forEach((value, key) => {
            //     sessionStorage.setItem(key, value);
            // });
            utmKeys.forEach(key => {
                const value = stateParams.get(key);
                if (value) sessionStorage.setItem(key, value);
            });
        }
    };

    return {
        updateUTMSource
    };
}
