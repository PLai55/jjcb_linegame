import { ref } from 'vue';

export function useUTMSource() {
    const utmSource = ref('');

    const updateUTMSource = () => {
        localStorage.removeItem('utm_source');

        const urlParams = new URLSearchParams(window.location.search);
        urlParams.forEach((value, key) => {
            if (key === 'utm_source') {
                utmSource.value = value.toLowerCase();
                sessionStorage.setItem('utm_source', value);
            } else {
                sessionStorage.setItem(key, value);
            }
        });

        let source = urlParams.get('utm_source')?.toLowerCase();
        const liffState = urlParams.get('liff.state');
        if (liffState) {
            const decodedState = decodeURIComponent(liffState); // 轉換 "?utm_source=x"
            const stateParams = new URLSearchParams(decodedState);
            source = stateParams.get('utm_source')?.toLowerCase() || source; // 取 `liff.state` 內的 `utm_source`
        }

        if (source) {
            sessionStorage.setItem('utm_source', source);
            utmSource.value = source;
        } else {
            utmSource.value = sessionStorage.getItem('utm_source') || '';
        }
    };

    return {
        updateUTMSource
    };
}
