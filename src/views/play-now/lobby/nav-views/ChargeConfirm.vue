<script setup>
const props = defineProps({
    payment: {
        type: String,
        default: '電信帳單'
    },
    amount: {
        type: Number,
        default: 100
    },
    coin: {
        type: Number,
        default: 10000
    },
    buttons: {
        type: Object
    }
});
</script>

<template>
    <div class="max-w-[430px] w-full h-full content-wrapper">
        <div class="content flex flex-col items-center">
            <div
                class="pay-info flex flex-col p-4 w-[80%] rounded-lg shadow-inner text-[#ffffff] bg-[#632d38] mb-4"
            >
                <div class="flex flex-row justify-between p-2">
                    <span>支付方式</span>
                    <span>{{ props.payment }}</span>
                </div>
                <div class="flex flex-row justify-between p-2">
                    <span>支付金額</span>
                    <span>{{ props.amount }}</span>
                </div>
                <div class="flex flex-row justify-between p-2">
                    <span>轉換點數</span>
                    <span>{{ props.coin }}</span>
                </div>
            </div>
            {{ props.buttons }}
        </div>
    </div>
</template>

<style scoped>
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
    }
}

.pay-info {
    box-shadow:
        inset 1px 1px 1px rgba(0, 0, 0, 0.32),
        1px 1px 1px rgba(255, 255, 255, 0.32);
    div:not(:last-child) {
        position: relative;
        &::after {
            content: '';
            position: absolute;
            display: block;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 2px;
            background-image: linear-gradient(
                90deg,
                transparent,
                #af7557 50%,
                transparent 100%
            );
        }
    }
}
</style>
