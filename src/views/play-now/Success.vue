<script setup>
import { useGtm } from '@gtm-support/vue-gtm';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const countdown = ref(15);

const backToLobby = () => {
    router.push({ name: 'play-now-lobby' });
};

// 設置自動倒數返回大廳
onMounted(() => {
    const timer = setInterval(() => {
        countdown.value--;
        if (countdown.value <= 0) {
            clearInterval(timer);
            backToLobby();
        }
    }, 1000);

    // const utm = sessionStorage.getItem('utm_source');

    // if (utm === 'x') {
    //     useGtm().trackEvent({
    //         event: 'tw-p5atg-p5ir4',
    //         category: 'Charge'
    //     });
    //     window.twq('event', 'tw-p5atg-p5ir4', {});
    // } else {
    //     fbq('track', 'Purchase', {});
    // }
});
</script>

<template>
    <div class="max-w-[430px] w-full h-full content-wrapper">
        <div class="content text-center">
            <h3>支付成功</h3>
            <div class="mt-[24px] text-center">
                <p>{{ countdown }} 秒後自動返回大廳</p>
                <button
                    @click="backToLobby"
                    class="mt-[16px] px-[24px] py-[8px] rounded-[8px] bg-[#452201] text-white"
                >
                    立即返回大廳
                </button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.content-wrapper {
    width: 100%;
    height: 100%;
    position: relative;
    padding: 24px 0 32px 0;

    .content {
        width: 100%;
        height: 100%;
    }
}
</style>
