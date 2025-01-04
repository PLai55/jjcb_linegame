<script setup>
import { ref, onMounted, nextTick } from 'vue';
import { useCoinStore } from '@/stores/useCoinStore';
import { ChevronRight, RefreshCcw } from 'lucide-vue-next';
import { useLoading } from '@/vue-hooks/useLoading';
import { useAuthStore } from '@/stores/useAuthStore';
import { requestGameMoneyBack } from '@/api/member/wallet/requestGameMoneyBack';
import { myMoney } from '@/api/member/wallet/myMoney';
import { myWinAmount } from '@/api/member/my-game-data/myWinAmount';
import { format } from 'date-fns';

const emit = defineEmits(['componentLoaded']);
const { isLoaded } = useLoading('personInfo', emit);

const authStore = useAuthStore();
const token = authStore.token;

// 用戶金幣
const money = ref('');

// 用戶今日贏分
const winPoints = ref('');

const startTime = ref(`${format(new Date(), 'yyyy-MM-dd')} 00:00:00`);
const endTime = ref(`${format(new Date(), 'yyyy-MM-dd')} 23:59:59`);

const getMyWinPoints = async () => {
    // console.log('startTime -> ', startTime.value);
    // console.log('endTime -> ', endTime.value);

    try {
        const response = await myWinAmount(startTime, endTime, token);
        // console.log('myWinAmount API Response: ', response);

        if (response.status === 'ok') {
            winPoints.value = response.data.totalWinAmount;
            // console.log('my win points -> ', winPoints.value);
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

const getMoneyValue = async () => {
    try {
        const response = await myMoney(token);
        // console.log('myMoney API Response: ', response);

        if (response.status === 'ok') {
            money.value = response.data.money;
            // console.log('my money -> ', money.value);
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

const getMoneyBackFirst = async () => {
    try {
        await requestGameMoneyBack(token);
    } catch (error) {
        console.error('Fetching API Error: ', error);
    }
};

const getMyMoney = async () => {
    try {
        const refreshIcon = document.querySelector('.refresh svg');
        if (refreshIcon) {
            refreshIcon.classList.add('rotate-animation');
        }

        await getMoneyValue();

        setTimeout(() => {
            if (refreshIcon) {
                refreshIcon.classList.remove('rotate-animation');
            }
        }, 1000);
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

const refreshMoney = async () => {
    try {
        await getMoneyBackFirst();
        await getMyMoney();
    } catch (error) {
        console.error('Fetching API Error: ', error);
    }
};

onMounted(async () => {
    await getMoneyValue();
    await getMyWinPoints();
    nextTick(() => {
        emit('componentLoaded');
    });
});
</script>

<template>
    <div class="account-info-box">
        <div class="info-header">
            <div>實幣</div>
        </div>
        <div class="info-content">
            <div class="my-money font-stretch-90">
                {{ money }}
                <div class="refresh hover:cursor-pointer" @click="refreshMoney">
                    <RefreshCcw />
                </div>
            </div>
        </div>

        <div class="info-footer">
            <div>今日贏分: {{ winPoints }}</div>
        </div>
    </div>
</template>

<style scoped>
.account-info-box {
    width: 100%;
    border-radius: 16px;
    display: flex;
    justify-content: center;
    align-items: flex-center;
    flex-direction: column;
    position: relative;
    padding-top: 10px;
    padding-bottom: 10px;

    &::before {
        content: '';
        position: absolute;
        display: block;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 1px;
        background-image: linear-gradient(
            to right,
            rgba(255, 255, 255, 0),
            #bc805d,
            rgba(255, 255, 255, 0)
        );
    }

    .info-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-direction: row;
        color: #efba31;

        p {
            font-size: 12px;
            margin-top: -4px;
        }
    }

    .info-content {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-direction: row;

        .my-money {
            /* width: calc((100% - 24px) / 2); */
            width: 100%;
            color: #efba31;
            text-shadow: 2px 2px 2px rgba(0, 0, 0, 0.831);
            font-size: 40px;
            font-weight: 800;
            line-height: 1;
            left: 0;
            letter-spacing: 2px;
            text-align: left;

            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            flex-direction: row;

            .refresh {
                padding-right: 12px;
                padding-top: 8px;
            }
        }
    }

    .info-footer {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-direction: row;
        font-size: 12px;
        color: #e4a4a5;
    }
}

.rotate-animation {
    animation: rotate 1s linear;
}

@keyframes rotate {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}

/* 加入過渡效果讓hover更順暢 */
.refresh svg {
    transition: transform 0.2s ease;
}

.refresh:hover svg {
    transform: scale(1.1);
}
</style>
