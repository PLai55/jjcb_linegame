<script setup>
import { onMounted, ref } from 'vue';
import ChargeSelectionElement from '../components/ChargeSelectionElement.vue';
import lineplay from '@/assets/images/play-now/store/store-payment-linepay.png';
import ChargeSelections from '../components/ChargeSelections.vue';
import off95percent from '@/assets/images/play-now/store/store-95off.png';
import coins from '@/assets/images/play-now/store/store-coins.png';
import coinsHuge from '@/assets/images/play-now/store/store-coins-huge.png';
import coinsLarge from '@/assets/images/play-now/store/store-coins-large.png';
import coinsMedium from '@/assets/images/play-now/store/store-coins-medium.png';
import coinsSmall from '@/assets/images/play-now/store/store-coins-small.png';
import CurrentCoin from '../components/CurrentCoin.vue';
import Input from '@/components/data-entry/Input.vue';
import InputSideLabel from '@/components/data-entry/InputSideLabel.vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { requestDeposit } from '@/api/member/charge/requestDeposit';
import { deposit } from '@/api/v1/member/charge/deposit';
import { useAuthStore } from '@/stores/useAuthStore';
import gashDepositBtn from '@/assets/images/play-now/store/gash-deposit-btn.png';

const authStore = useAuthStore();
const token = authStore.token;
const serviceID = 1;
const amount = ref(0);

const props = defineProps({
    navigateToPage: Function,
    setReturnable: Function,
    openPopup: Function
});

const cardPassword = ref('');

const amounts = [
    { coin: '1,110,000點', cash: '$10,000', img: off95percent, value: 10000 },
    { coin: '550,000點', cash: '$5,000', img: off95percent, value: 5000 },
    { coin: '220,000點', cash: '$2,000', img: coinsLarge, value: 2000 },
    { coin: '110,000點', cash: '$1,000', img: coinsMedium, value: 1000 },
    { coin: '51,000點', cash: '$500', img: coinsSmall, value: 500 },
    { coin: '22,000點', cash: '$200', img: coinsSmall, value: 200 },
    { coin: '11,000點', cash: '$100', img: coinsSmall, value: 100 }
];

const selections = amounts.map(({ coin, cash, img, value }) => ({
    coin,
    cash,
    img
}));

const decodeBase64 = (base64String) => {
    try {
        if (!base64String) {
            // console.log('base64String 是空的');

            return null;
        }
        // console.log('解碼前的值:', base64String);
        // console.log('長度:', base64String.length);
        return window.atob(base64String);
    } catch (error) {
        console.error('Base64 解碼錯誤:', error);
        console.error('問題字串:', base64String);
        return null;
    }
};

const submitForm = (formData) => {
    const { decodedHTML, cardPassword } = formData;
    const parser = new DOMParser();
    const doc = parser.parseFromString(decodedHTML, 'text/html');
    const form = doc.querySelector('form');
    const dataInput = doc.querySelector('input[name="data"]');
    // console.log('data 的 XML 內容:', atob(dataInput.value));

    if (form) {
        const dynamicForm = document.createElement('form');
        dynamicForm.method = form.method;
        dynamicForm.action = form.action;

        // 複製原表單的隱藏 input
        form.querySelectorAll('input[type="hidden"]').forEach((input) => {
            const clonedInput = document.createElement('input');
            clonedInput.type = 'hidden';
            clonedInput.name = input.name;
            clonedInput.value = input.value;
            dynamicForm.appendChild(clonedInput);
        });

        // 新增卡號和密碼
        [{ name: 'cardPassword', value: cardPassword }].forEach(
            ({ name, value }) => {
                const input = document.createElement('input');
                input.type = 'hidden';
                input.name = name;
                input.value = value;
                dynamicForm.appendChild(input);
            }
        );

        // console.log('表單內容:', dynamicForm.innerHTML);

        document.body.appendChild(dynamicForm);
        dynamicForm.submit();
    }
};

const handleDeposit = async () => {
    try {
        // console.log('typeof amount.value: ', typeof amount.value);
        console.log('serviceID', serviceID);
        console.log('token', token);
        console.log('amount', amount.value);
        const paid = 'COPGAM05';
        const response = await deposit(paid, amount.value);
        console.log('requestDeposit API response: ', response);

        let my_form = document.createElement('FORM');
        my_form.name = 'myForm';
        my_form.method = 'POST';
        my_form.action =
            'https://stage-api.eg.gashplus.com/CP_Module/order.aspx';

        let my_tb = document.createElement('INPUT');
        my_tb.type = 'HIDDEN';
        my_tb.name = 'data';
        my_tb.value = response.data.data;
        my_form.appendChild(my_tb);
        document.body.appendChild(my_form);
        my_form.submit();

        return;
        if (response.status === 'ok') {
            if (response.data && response.data.data.data) {
                const decodedHTML = decodeBase64(response.data.data.data);
                if (!decodedHTML) {
                    console.error('Base64 解碼失敗');
                    return;
                }

                // 檢查解碼後的 HTML 看看有什麼內容
                // console.log('解碼後的 HTML:', decodedHTML);

                // 檢查創建表單前打印即將提交的數據
                // console.log('即將提交的密碼:', cardPassword.value);

                submitForm({
                    decodedHTML,
                    cardPassword: cardPassword.value
                });
            }
        }
    } catch (error) {
        console.error('Feching API error: ', error);
    }
};

onMounted(() => {
    if (props.setReturnable) {
        props.setReturnable(true);
    }
});
</script>
<template>
    <div class="scroll-bar w-[90%] mx-auto overflow-y-auto">
        <div class="divider w-full pb-5 gap-3 flex flex-row justify-center">
            <div class="flex flex-col gap-3 items-center mt-4 max-w-[280px]">
                <span class="text-white">
                    使用
                    <span class="text-[#e9d9ab]">GASH儲值密碼</span>
                    於gash儲值平台輸入 即可完成儲值
                </span>
                <img
                    :src="gashDepositBtn"
                    class="cursor-pointer w-[200px] h-[65px]"
                    @click="handleDeposit"
                />
            </div>
        </div>
        <div class="flex flex-col mx-auto">
            <ChargeSelections
                :data="selections"
                :class="'mt-5'"
                :hideBuyBtn="true"
            />
        </div>
    </div>
    <CurrentCoin />
</template>
<style scoped>
.scroll-bar {
    height: 100%;
    padding-top: 15px;
    padding-bottom: 150px;
    padding-right: 5px;
    mask-image: linear-gradient(
        to bottom,
        transparent 0%,
        black 5%,
        black 95%,
        transparent 100%
    );
    &::-webkit-scrollbar {
        height: 4px;
        width: 5px;
    }
    &::-webkit-scrollbar-track {
        background-color: transparent;
        margin: 20px;
    }
    &::-webkit-scrollbar-thumb {
        border-radius: 10px;
        width: 4px;
        background-color: #aa5364;
    }
}
.divider {
    position: relative;
    &:after {
        position: absolute;
        content: '';
        display: block;
        width: 90%;
        height: 2px;
        bottom: 0;
        background-image: linear-gradient(
            90deg,
            transparent 0%,
            #ffcd79 50%,
            transparent 100%
        );
    }
}
</style>
