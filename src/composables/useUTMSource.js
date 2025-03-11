import qrcodeUtm from '@/assets/images/official/qrcode-utm.png';
import qrcode from '@/assets/images/official/qrcode.png';
import { computed, onMounted, ref } from 'vue';

export function useUTMSource() {
    const utmSource = ref('');

    const qrCodeImage = computed(() => {
        return utmSource.value === 'x' ? qrcodeUtm : qrcode;
    });

    onMounted(() => {
        const urlParams = new URLSearchParams(window.location.search);
        let source = urlParams.get('utm_source')?.toLocaleLowerCase();
        if (source) {
            localStorage.setItem('utm_source', source);
            utmSource.value = source;
        } else {
            utmSource.value = localStorage.getItem('utm_source') || '';
        }
    });

    return {
        qrCodeImage
    };
}
