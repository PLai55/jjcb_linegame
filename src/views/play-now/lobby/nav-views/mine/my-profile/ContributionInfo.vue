<script setup>
import { watch, ref } from 'vue';

const contributions = [
    {
        contribution: 0,
        info: '新註冊玩家，沒有資訊參考'
    },
    {
        contribution: '1~59',
        info: '有不當行為遭檢舉或申訴或違反遊戲規章者 '
    },
    {
        contribution: '60~64',
        info: '剛開始遊戲的玩家 '
    },
    {
        contribution: '65~69',
        info: '較少互動或偶爾參加遊戲活動的玩家 '
    },
    {
        contribution: '70~89',
        info: '時常有互動或較頻繁參加遊戲活動的玩家 '
    },
    {
        contribution: '90以上',
        info: '良好互動與踴躍參加遊戲活動的玩家'
    }
];

const showBase = ref(false);
const showWindow = ref(false);

const props = defineProps({
    isOpen: {
        type: Boolean,
        default: false // 預設為 false
    }
});

watch(
    () => props.isOpen,
    (newValue) => {
        if (newValue) {
            showBase.value = true;
            showWindow.value = true;
        } else {
            showWindow.value = false;
            setTimeout(() => {
                showBase.value = false;
            }, 500);
        }
    }
);
</script>
<template>
    <!-- 貢獻度說明視窗 -->
    <div
        v-show="showBase"
        class="absolute z-[150] w-full h-dvh top-0 left-0 backdrop-blur-md text-[15px]"
    >
        <Transition
            enter-active-class="animate__animated animate__fadeIn animate__faster"
            leave-active-class="animate__animated animate__fadeOut animate__faster"
        >
            <div
                v-show="showWindow"
                class="wrapper absolute translate-x-[-50%] translate-y-[-75%] top-[50%] left-[50%] w-[85%] h-[370px] rounded-2xl"
            >
                <table class="w-full h-full">
                    <thead>
                        <tr class="h-[50px]">
                            <th class="w-[20%]">貢獻度</th>
                            <th class="w-[70%]">狀態</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="(contribution, index) in contributions"
                            :key="index"
                            class="h-[50px] text-center"
                        >
                            <td>
                                {{ contribution.contribution }}
                            </td>
                            <td class="pl-8 pr-8">
                                {{ contribution.info }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </Transition>
    </div>
</template>
<style>
.wrapper {
    border: 1px solid #967fa1;
    overflow: hidden;
}

table {
    background-image: linear-gradient(to bottom, #c4b0d2, #957ea0);
    thead {
        background-color: #5c4264;
        color: #d3bfe2;
    }
    td {
        color: #302234;
        font-weight: bold;
        border: 1px solid #94649d;
    }
}
</style>
