import qrcodeUtm from '@/assets/images/official/qrcode-utm.png';
import qrcode from '@/assets/images/official/qrcode.png';
import { computed, ref } from 'vue';

export function useUTMSource() {
    const utmSource = ref('');

    const qrCodeImage = computed(() => {
        return utmSource.value === 'x' ? qrcodeUtm : qrcode;
    });

    const updateUTMSource = () => {
        localStorage.removeItem('utm_source');

        const urlParams = new URLSearchParams(window.location.search);
        let source = urlParams.get('utm_source')?.toLowerCase();

        const liffState = urlParams.get('liff.state');
        if (liffState) {
            const decodedState = decodeURIComponent(liffState); // 轉換 "?utm_source=x"
            const stateParams = new URLSearchParams(decodedState);
            source = stateParams.get('utm_source')?.toLowerCase() || source; // 取 `liff.state` 內的 `utm_source`
        }

        if (source) {
            sessionStorage.setItem('utm_source', source);
            // localStorage.setItem('utm_source', source);
            utmSource.value = source;
        } else {
            utmSource.value = sessionStorage.getItem('utm_source') || '';
            // utmSource.value = localStorage.getItem('utm_source') || '';
        }
    };

    return {
        utmSource,
        qrCodeImage,
        updateUTMSource
    };
}
