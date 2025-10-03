<script setup>
import { deposit, gashWay, smseDeposit } from '@/api/payment';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import Divider from '@/components/play-now/Divider.vue';
import ChargeType from '@/components/play-now/charge/ChargeType.vue';
import constant from '@/utils/constant';
import { onMounted, ref } from 'vue';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { alertSound, isSoundsOpen, setSound } from '@/utils/soundsManager';

const { showReminder } = useReminderPopup();

const paymentImgMap = {
    // GASH 序號
    COPGAM05: {
        name: '序號儲值',
        image: new URL(
            '@/assets/images/play-now/store/store-payment-gash-logo.webp',
            import.meta.url
        )
    },
    // 信用卡
    BNK80702: {
        name: '信用卡',
        image: new URL(
            '@/assets/images/play-now/store/payment-creditcard.webp',
            import.meta.url
        )
    },
    // LINE PAY
    COPLPC01: {
        name: 'Line Pay',
        image: new URL(
            '@/assets/images/play-now/store/store-payment-linepay.webp',
            import.meta.url
        )
    },
    // 速買配
    SMSE21: {
        name: '銀行轉帳',
        image: new URL(
            '@/assets/images/play-now/store/payment-atm.webp',
            import.meta.url
        )
    },
    // 銀行轉帳
    BNK80806: {
        name: '銀行轉帳',
        image: new URL(
            '@/assets/images/play-now/store/payment-atm.webp',
            import.meta.url
        )
    },

    // 中華電信
    TELCHT05: {
        name: '中華電信',
        image: new URL(
            '@/assets/images/play-now/store/store-payment-chunghwa.webp',
            import.meta.url
        )
    },
    // 遠傳電信
    TELFET01: {
        name: '遠傳電信',
        image: new URL(
            '@/assets/images/play-now/store/store-payment-fet.webp',
            import.meta.url
        )
    },
    // 台灣大哥大
    TELTCC01: {
        name: '台灣大哥大',
        image: new URL(
            '@/assets/images/play-now/store/store-payment-tai.webp',
            import.meta.url
        )
    },
    // 速買配
    SMSE21: {
        name: '速買配',
        image: new URL(
            '@/assets/images/play-now/store/store-smilepay.webp',
            import.meta.url
        )
    },
    BNK82212: {
        name: 'Apple Pay',
        image: new URL(
            '@/assets/images/play-now/store/Apple_Pay-Logo.webp',
            import.meta.url
        )
    },
    BNK82213: {
        name: 'Google Pay',
        image: new URL(
            '@/assets/images/play-now/store/Google-pay-acceptance-mark-icon.webp',
            import.meta.url
        )
    }
};

const props = defineProps({
    openPopup: Function,
    setReturnable: Function,
    navigateToPage: Function,
    pageData: Object
});

// 取得儲值金額的付款方式
const paymentData = ref([]);
const getPayWay = async () => {
    showLoading();
    try {
        const payType = props.pageData.type;
        const result = await gashWay({
            type: payType
        });

        const { code, data } = result.data;

        if (code === constant.ResponseCode.Success) {
            const temp = data
                .map((item) => {
                    item.name = paymentImgMap[item.paid].name;
                    return {
                        ...item,
                        image: paymentImgMap[item.paid].image
                    };
                })
                .sort((a, b) => a.name.localeCompare(b.name));

            paymentData.value = temp;
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

const decodeBase64 = (base64String) => {
    try {
        if (!base64String) {
            return null;
        }
        return window.atob(base64String);
    } catch (error) {
        console.error('Base64 解碼錯誤:', error);
        console.error('問題字串:', base64String);
        return null;
    }
};

const handleDeposit = async (payment) => {
    setSound(alertSound, isSoundsOpen);
    const isBankTransfer = payment.name === '銀行轉帳';
    const isSMSE = payment.third_party_name === 'smse';

    if (isBankTransfer) {
        await showReminder('儲值15分鐘內未獲得點數，請聯繫客服協助。');
    }
    if (isSMSE) {
        handleSMSEDeposit(payment);
        return;
    }

    handleGashDeposit(payment);
};

const handleGashDeposit = async (payment) => {
    try {
        const { code } = payment;

        const response = await deposit(code);

        if (response.data.status === 'ok') {
            let my_form = document.createElement('FORM');
            my_form.name = 'myForm';
            my_form.method = 'POST';
            my_form.action = decodeBase64(response.data.url);

            let my_tb = document.createElement('INPUT');
            my_tb.type = 'HIDDEN';
            my_tb.name = 'data';
            my_tb.value = response.data.data;
            my_form.appendChild(my_tb);
            document.body.appendChild(my_form);
            my_form.submit();
        }
    } catch (error) {
        console.error('Feching API error: ', error);
    }
};

let smseDepositWindow = null;
const handleSMSEDeposit = async (payment) => {
    if (smseDepositWindow && !smseDepositWindow.closed) {
        smseDepositWindow.focus();
        return;
    }

    try {
        const { code: paymentCode } = payment;
        const resp = await smseDeposit({
            code: paymentCode
        });

        const { code, data } = resp.data;
        if (code === constant.ResponseCode.Success) {
            if (data.url) {
                const parseURL = decodeBase64(data.url);
                smseDepositWindow = window.open(parseURL, 'name=smsedeposit');
            }
        }
    } catch (error) {
        console.error('Feching API error: ', error);
    }
};

onMounted(async () => {
    await getPayWay();
});
</script>

<template>
    <div class="max-w-[430px] w-full h-full content-wrapper relative mx-auto">
        <p
            class="absolute left-[50%] translate-x-[-50%] top-2.5 font-extrabold text-[#333333]"
        >
            儲值方式
        </p>
        <Divider />
        <div class="content">
            <div class="flex flex-wrap gap-4 px-8">
                <ChargeType
                    v-for="(payment, index) in paymentData"
                    :key="`methodIndex__${index}`"
                    :src="payment.image"
                    :text="payment.name"
                    :class="{
                        'Apple-Pay': payment.name === 'Apple Pay'
                    }"
                    class="element hover:text-deepPurple"
                    @click="handleDeposit(payment)"
                />
            </div>
        </div>
    </div>
</template>

<style scoped>
.element {
    width: 47%;
}
.shadow-button {
    box-shadow: inset 0px -5px 5px rgba(0, 0, 0, 0.32);
}
.promote {
    position: relative;
    &::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: calc(100% - 5px);
        height: calc(100% - 5px);
        border: 1px solid #9cb4ff;
        border-radius: 1000px;
    }
}

.content-wrapper {
    width: 100%;
    height: 100%;
    position: relative;
    padding: 5px 0 32px 0;

    .content {
        width: 100%;
        height: 100%;
        padding-bottom: 12px;
        overflow-y: auto;

        /* 隱藏滾動條 */
        &::-webkit-scrollbar {
            display: none;
        }
        -ms-overflow-style: none; /* IE and Edge */
        scrollbar-width: none; /* Firefox */
    }
}
</style>
