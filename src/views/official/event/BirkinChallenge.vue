<script setup>
import { Lock, Flame } from 'lucide-vue-next';
import SectionContent from '../components/event/SectionContent.vue';
import { formatWithCommas, getVIPImage } from '@/utils/common';
import { computed, onMounted, reactive, ref } from 'vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import Pagination from '@/components/visuals/Pagination.vue';

const eventList = [
    {
        label: '柏金積分挑戰賽'
    }
];

const eventPhase = reactive([
    {
        step: 1,
        isLock: true,
        isExpired: false,
        name: '第一階段',
        startTime: '2025-01-20 00:00:00',
        endTime: '2025-02-19 23:59:59',
        style: 'bg-coffee',
        missionList: [
            {
                description: '好友使用自己的邀請碼，成功綁定帳號',
                isHighlight: true,
                isNew: false,
                score: [11000, 12000, 13000, 14000, 15000]
            },
            {
                description: '邀請碼綁定後，好友首儲NT$ 100 元（含）以上',
                isHighlight: true,
                isNew: false,
                score: [22000, 24000, 26000, 28000, 30000]
            },
            {
                description: '每儲值NT$ 1 元',
                isHighlight: false,
                isNew: false,
                score: [10, 10, 10, 10, 10]
            },
            {
                description: '每投注 100 寶幣',
                isHighlight: false,
                isNew: false,
                score: [1, 1, 1, 1, 1]
            },
            {
                description: '任一真人遊戲每贏得 50 寶幣',
                isHighlight: false,
                isNew: false,
                score: [1, 1, 1, 1, 1]
            }
        ]
    },
    {
        step: 2,
        isLock: true,
        isExpired: false,
        startTime: '2025-02-20 00:00:00',
        endTime: '2025-03-19 23:59:59',
        name: '第二階段',
        style: 'bg-yellow-400',
        missionList: [
            {
                description: '好友使用自己的邀請碼，成功綁定帳號',
                isHighlight: false,
                isNew: false,
                score: [1000, 1000, 1000, 1000, 1000]
            },
            {
                description: '邀請碼綁定後，好友首儲NT$ 100 元（含）以上',
                isHighlight: false,
                isNew: false,
                score: [20000, 20000, 20000, 20000, 20000]
            },
            {
                description: '每儲值NT$ 1 元',
                isHighlight: false,
                isNew: false,
                score: [10, 10, 10, 10, 10]
            },
            {
                description: '每投注 100 寶幣',
                isHighlight: true,
                isNew: false,
                score: [1.2, 1.4, 1.6, 1.8, 2]
            },
            {
                description: '任一真人遊戲每贏得 50 寶幣',
                isHighlight: false,
                isNew: false,
                score: [1, 1, 1, 1, 1]
            },
            {
                description: 'Facebook 粉絲團按讚追蹤（限一次）',
                isHighlight: false,
                isNew: true,
                score: [300, 300, 300, 300, 300]
            },
            {
                description: 'IG 粉絲團按讚追蹤（限一次）',
                isHighlight: false,
                isNew: true,
                score: [300, 300, 300, 300, 300]
            }
        ]
    },
    {
        step: 3,
        isLock: true,
        isExpired: false,
        name: '第三階段',
        startTime: '2025-03-20 00:00:00',
        endTime: '2025-04-19 23:59:59',
        style: 'bg-yellow-400',
        missionList: [
            {
                description: '好友使用自己的邀請碼，成功綁定帳號',
                isHighlight: false,
                isNew: false,
                score: [1000, 1000, 1000, 1000, 1000]
            },
            {
                description: '邀請碼綁定後，好友首儲NT$ 100 元（含）以上',
                isHighlight: false,
                isNew: false,
                score: [20000, 20000, 20000, 20000, 20000]
            },
            {
                description: '每儲值NT$ 1 元',
                isHighlight: true,
                isNew: false,
                score: [11, 12, 13, 14, 15]
            },
            {
                description: '每投注 100 寶幣',
                isHighlight: false,
                isNew: false,
                score: [1, 1, 1, 1, 1]
            },
            {
                description: '任一真人遊戲每贏得 50 寶幣',
                isHighlight: false,
                isNew: false,
                score: [1, 1, 1, 1, 1]
            },
            {
                description: 'Facebook 粉絲團按讚追蹤（限一次）',
                isHighlight: false,
                isNew: false,
                score: [300, 300, 300, 300, 300]
            },
            {
                description: 'IG 粉絲團按讚追蹤（限一次）',
                isHighlight: false,
                isNew: false,
                score: [300, 300, 300, 300, 300]
            },
            {
                description: '分享遊戲畫面（每日一次）',
                isHighlight: false,
                isNew: true,
                score: [100, 100, 100, 100, 100]
            }
        ]
    },
    {
        step: 4,
        isLock: true,
        isExpired: false,
        name: '第四階段',
        startTime: '2025-04-20 00:00:00',
        endTime: '2025-05-19 23:59:59',
        style: 'bg-yellow-400',
        missionList: [
            {
                description: '好友使用自己的邀請碼，成功綁定帳號',
                isHighlight: false,
                isNew: false,
                score: [1000, 1000, 1000, 1000, 1000]
            },
            {
                description: '邀請碼綁定後，好友首儲NT$ 100 元（含）以上',
                isHighlight: false,
                isNew: false,
                score: [20000, 20000, 20000, 20000, 20000]
            },
            {
                description: '每儲值NT$ 1 元',
                isHighlight: false,
                isNew: false,
                score: [10, 10, 10, 10, 10]
            },
            {
                description: '每投注 100 寶幣',
                isHighlight: true,
                isNew: false,
                score: [1, 1, 1, 1, 1]
            },
            {
                description: '任一真人遊戲每贏得 50 寶幣',
                isHighlight: true,
                isNew: false,
                score: [1.2, 1.4, 1.6, 1.8, 2]
            },
            {
                description: 'Facebook 粉絲團按讚追蹤（限一次）',
                isHighlight: false,
                isNew: false,
                score: [300, 300, 300, 300, 300]
            },
            {
                description: 'IG 粉絲團按讚追蹤（限一次）',
                isHighlight: false,
                isNew: false,
                score: [300, 300, 300, 300, 300]
            },
            {
                description: '分享遊戲畫面（每日一次）',
                isHighlight: false,
                isNew: false,
                score: [100, 120, 140, 160, 180]
            },
            {
                description: '登入遊戲（每日一次）',
                isHighlight: false,
                isNew: true,
                score: [50, 50, 50, 50, 50]
            }
        ]
    },
    {
        step: 5,
        isLock: true,
        isExpired: false,
        name: '第五階段',
        startTime: '2025-05-20 00:00:00',
        endTime: '2025-06-19 23:59:59',
        style: 'bg-yellow-400',
        missionList: [
            {
                description: '好友使用自己的邀請碼，成功綁定帳號',
                isHighlight: true,
                isNew: false,
                score: [1100, 1200, 1300, 1400, 1500]
            },
            {
                description: '邀請碼綁定後，好友首儲NT$ 100 元（含）以上',
                isHighlight: true,
                isNew: false,
                score: [22000, 24000, 26000, 28000, 30000]
            },
            {
                description: '每儲值NT$ 1 元',
                isHighlight: false,
                isNew: false,
                score: [11, 12, 13, 14, 15]
            },
            {
                description: '每投注 100 寶幣',
                isHighlight: false,
                isNew: false,
                score: [1.2, 1.4, 1.6, 1.8, 2]
            },
            {
                description: '任一真人遊戲每贏得 50 寶幣',
                isHighlight: false,
                isNew: false,
                score: [1.2, 1.4, 1.6, 1.8, 2]
            },
            {
                description: 'Facebook 粉絲團按讚追蹤（限一次）',
                isHighlight: false,
                isNew: true,
                score: [300, 300, 300, 300, 300]
            },
            {
                description: 'IG 粉絲團按讚追蹤（限一次）',
                isHighlight: false,
                isNew: true,
                score: [300, 300, 300, 300, 300]
            },
            {
                description: '分享遊戲畫面（每日一次）',
                isHighlight: false,
                isNew: true,
                score: [100, 120, 140, 160, 180]
            },
            {
                description: '登入遊戲（每日一次）',
                isHighlight: false,
                isNew: true,
                score: [60, 70, 80, 90, 100]
            },
            {
                description: '指定渠道單筆儲值NT$ 100 元（含）以上（每日一次）',
                isHighlight: false,
                isNew: true,
                score: [1000, 1000, 1000, 1000, 1000]
            }
        ]
    }
]);

const events = [
    {
        name: '活動一. 階段積分挑戰賽',
        descriptions: [
            '每階段於 19 日 23:59 結束排行並結算積分，依名次派發獎勵，並於下一階段開始時更新條件。',
            '每階段積分獎勵如下：'
        ],
        rewards: [
            { rankRange: '第 1 ~ 20 名', reward: '1,000,000 寶幣' },
            { rankRange: '第 21 ~ 50 名', reward: '500,000 寶幣' },
            { rankRange: '第 51 ~ 100 名', reward: '200,000 寶幣' }
        ],
        style: 'bg-gradient-softPurple'
    },
    {
        name: '活動二. 總積分王者賽',
        descriptions: [
            '活動結束時，將五個階段的積分進行累計，根據總積分排行發放豐厚獎勵。',
            '總排行獎勵如下：'
        ],
        rewards: [
            { rankRange: '第 1 名', reward: '柏金包' },
            { rankRange: '第 2 ~ 20 名', reward: '1,000,000 寶幣' },
            { rankRange: '第 21 ~ 50 名', reward: '600,000 寶幣' },
            { rankRange: '第 51 ~ 100 名', reward: '300,000 寶幣' }
        ],
        style: 'bg-gradient-softPink'
    }
];

const uStore = useUserInfoStore();

const activePhase = ref(null);
const activePhaseContent = computed(() => {
    // 如果沒有階段，找第一個解鎖的階段
    if (!activePhase.value) {
        return eventPhase.find((phase) => !phase.isLock);
    }
    // 不然返回使用者點擊的階段
    return eventPhase.find((phase) => phase.step === activePhase.value);
});

const userProfile = computed(() => uStore.officialProfile);

const copyInviteCode = async () => {
    try {
        if (userProfile.value.inviteCode !== '') {
            await navigator.clipboard.writeText(userProfile.value.inviteCode);
            alert('邀請碼已複製！');
        }
    } catch (err) {}
};

const updateEventPhases = (phases) => {
    const now = new Date();

    phases.forEach((phase) => {
        if (phase.startTime && phase.endTime) {
            const startTime = new Date(phase.startTime);
            const endTime = new Date(phase.endTime);

            // 如果未解鎖且當前時間已超過 startTime，則解鎖
            if (phase.isLock && now >= startTime) {
                phase.isLock = false; // 保持解鎖狀態
                activePhase.value = phase.step; //
            }
            if (now > endTime) {
                // 如果時間已超過 endTime，設置為過期
                phase.isExpired = true;
            }
        } else {
            phase.isLock = true; // 如果沒有時間，保持鎖定
            phase.isExpired = false; // 不設為過期
        }
    });

    console.log(phases);
};

onMounted(() => {
    updateEventPhases(eventPhase);
});
</script>
<template>
    <section class="flex flex-col gap-y-4">
        <img
            class="w-full pt-24"
            src="@/assets/images/event/birkin/banner_01.webp"
            alt=""
        />
        <section
            class="xl:w-3/4 flex flex-col xl:flex-row mx-auto gap-x-4 px-4"
        >
            <div
                class="xl:w-1/4 h-fit bg-gradient-purpleBlush px-8 rounded-xl py-4 xl:py-10 xl:mt-28"
            >
                <ul
                    class="flex flex-col justify-start gap-y-4 h-fit shadow-inner-white rounded-xl px-2 py-4 border border-white"
                >
                    <li
                        v-for="(event, index) in eventList"
                        :key="`event__${index}`"
                        class="font-bold text-2xl text-white"
                    >
                        {{ event.label }}
                    </li>
                </ul>
            </div>
            <div class="w-full flex flex-col gap-y-4">
                <div class="pt-3 xl:pt-0">
                    <p class="flex flex-col xl:flex-row items-center">
                        <span class="text-3xl font-bold text-shadow-subtitle">
                            活動時間：
                        </span>
                        <span class="text-2xl">
                            2025/01/20 00:00:00 ~
                            <br class="block xs:hidden" />
                            2025/06/19 23:59:59
                        </span>
                    </p>
                </div>
                <div
                    class="flex items-center flex-col gap-y-4 xl:flex-row xl:gap-y-0 gap-x-4"
                >
                    <button
                        type="button"
                        v-for="(phase, index) in eventPhase"
                        :key="`step__${index}`"
                        class="w-2/3 xl:w-40 flex items-center justify-center px-6 py-2 text-white rounded-xl shadow-xl"
                        :class="{
                            'bg-royalPurple': activePhase === phase.step,
                            'bg-amethyst': !phase.isLock,
                            'bg-mediumGray': phase.isLock
                        }"
                        :disabled="phase.isLock"
                        @click="activePhase = phase.step"
                    >
                        <span class="font-bold text-lg">
                            {{ phase.name }}
                        </span>
                        <Lock
                            v-if="phase.isLock"
                            :size="20"
                            class="ml-auto"
                        ></Lock>
                    </button>
                </div>
                <div
                    class="bg-gradient-purpleBlush border-2 border-lavenderBlush rounded-xl p-4 flex flex-col gap-y-2"
                >
                    <div class="flex justify-between items-center px-8">
                        <span
                            class="flex items-center text-3xl font-bold gap-x-2"
                        >
                            階段任務
                        </span>
                        <div class="flex items-center">
                            <span
                                class="text-xl text-white font-bold text-shadow-lg"
                            >
                                總積分：
                            </span>
                            <span
                                class="text-lg text-sunnyYellow text-shadow-lg"
                            >
                                {{ formatWithCommas(99999999) }}
                            </span>
                        </div>
                    </div>
                    <SectionContent>
                        <template #content>
                            <div
                                class="w-full flex flex-col xl:flex-row items-center gap-x-2 relative"
                            >
                                <template v-if="activePhaseContent">
                                    <img
                                        class="w-fit h-fit mb-2"
                                        :src="
                                            getVIPImage(
                                                uStore.officialProfile.vip
                                            )
                                        "
                                        alt=""
                                    />
                                    <ul
                                        class="w-full flex flex-col items-start gap-y-4"
                                    >
                                        <li
                                            v-for="(
                                                mission, index
                                            ) in activePhaseContent.missionList"
                                            :key="`mission__${index}`"
                                            class="w-full flex flex-col xs:flex-row items-center border-b border-b-gray-200 pb-4 xs:border-b-0"
                                        >
                                            <div
                                                class="w-fit flex flex-col xs:flex-row xs:flex-1 items-center"
                                            >
                                                <p
                                                    class="flex items-center gap-x-1 xs:w-2/3 font-bold text-shadow-sm text-xl"
                                                    :class="{
                                                        'text-gray-600':
                                                            mission.isHighlight,
                                                        'text-gray-300':
                                                            !mission.isHighlight
                                                    }"
                                                >
                                                    {{
                                                        `${mission.description}`
                                                    }}
                                                    <Flame
                                                        v-if="
                                                            mission.isHighlight
                                                        "
                                                        :stroke-width="4"
                                                        class="text-red-500 min-w-5 min-h-5"
                                                    />
                                                </p>
                                                <span
                                                    class="mx-1 my-2 xs:my-0 font-bold text-xl text-shadow-sm"
                                                    :class="{
                                                        'text-gray-600':
                                                            mission.isHighlight,
                                                        'text-gray-300':
                                                            !mission.isHighlight
                                                    }"
                                                >
                                                    積分：{{
                                                        formatWithCommas(
                                                            mission.score[0]
                                                        )
                                                    }}
                                                </span>
                                            </div>
                                            <div
                                                class="flex items-center w-fit text-shadow-sm font-bold text-lg"
                                                :class="{
                                                    'text-gray-600':
                                                        mission.isHighlight,
                                                    'text-gray-300':
                                                        !mission.isHighlight
                                                }"
                                            >
                                                <span>累積積分：</span>
                                                <span>
                                                    {{
                                                        formatWithCommas(
                                                            999999999
                                                        )
                                                    }}
                                                </span>
                                            </div>
                                            <hr
                                                class="block border-gray-200 xs:hidden"
                                            />
                                        </li>
                                    </ul>
                                    <div
                                        v-if="activePhaseContent.isExpired"
                                        class="absolute w-full h-full top-1/2 left-1/2 rounded-xl -translate-x-1/2 -translate-y-1/2 flex justify-center items-center"
                                    >
                                        <img
                                            src="@/assets/images/event/birkin/Finish.png"
                                            alt=""
                                        />
                                    </div>
                                </template>
                                <template v-else>
                                    <div class="font-bold text-2xl mx-auto">
                                        活動尚未開始
                                    </div>
                                </template>
                            </div>
                        </template>
                    </SectionContent>

                    <div class="flex flex-col gap-y-2 px-8">
                        <div
                            class="flex flex-col xl:flex-row xl:items-center justify-between gap-x-4"
                        >
                            <span class="text-left font-bold text-3xl">
                                好友列表
                            </span>
                            <div
                                class="flex flex-col xs:flex-row items-start xs:items-center gap-x-2"
                            >
                                <span class="text-3xl font-bold">
                                    我的邀請碼
                                </span>
                                <button
                                    type="button"
                                    class="py-1 px-8 rounded-2xl w-full xs:w-fit text-center text-lg bg-lightLavender text-dustyPurple"
                                    @click="copyInviteCode"
                                >
                                    {{ userProfile.inviteCode }}
                                </button>
                            </div>
                        </div>
                    </div>
                    <SectionContent>
                        <template #content>
                            <div class="text-2xl font-bold">尚未有好友資料</div>
                            <!-- <ul class="p-4 flex flex-wrap gap-y-2 xs:gap-x-5">
                                <li
                                    class="flex justify-center items-center gap-x-2 bg-friend bg-cover bg-center bg-no-repeat h-fit w-[320px] p-2 rounded-2xl"
                                >
                                    <img
                                        src="@/assets/images/play-now/avatar_01.png"
                                        alt=""
                                        class="w-fit h-16 border border-white rounded-full p-0.5"
                                    />
                                    <div class="flex flex-col gap-y-2">
                                        <div class="flex items-center gap-x-4">
                                            <img
                                                class="w-fit h-8"
                                                src="@/assets/images/play-now/vip/vip-01.png"
                                                alt=""
                                            />
                                            <span class="text-left">
                                                123123123123
                                            </span>
                                        </div>
                                        <div
                                            class="flex items-center justify-between"
                                        >
                                            <span class="font-semibold">
                                                註冊時間：
                                            </span>
                                            <span>2025-01-09</span>
                                        </div>
                                    </div>
                                </li>
                                <li
                                    class="flex justify-center items-center gap-x-2 bg-friend bg-cover bg-center bg-no-repeat h-fit w-[320px] p-2 rounded-2xl"
                                >
                                    <img
                                        src="@/assets/images/play-now/avatar_01.png"
                                        alt=""
                                        class="w-fit h-16 border border-white rounded-full p-0.5"
                                    />
                                    <div class="flex flex-col gap-y-2">
                                        <div class="flex items-center gap-x-4">
                                            <img
                                                class="w-fit h-8"
                                                src="@/assets/images/play-now/vip/vip-01.png"
                                                alt=""
                                            />
                                            <span class="text-left">
                                                123123123123
                                            </span>
                                        </div>
                                        <div
                                            class="flex items-center justify-between"
                                        >
                                            <span class="font-semibold">
                                                註冊時間：
                                            </span>
                                            <span>2025-01-09</span>
                                        </div>
                                    </div>
                                </li>
                                <li
                                    class="flex justify-center items-center gap-x-2 bg-friend bg-cover bg-center bg-no-repeat h-fit w-[320px] p-2 rounded-2xl"
                                >
                                    <img
                                        src="@/assets/images/play-now/avatar_01.png"
                                        alt=""
                                        class="w-fit h-16 border border-white rounded-full p-0.5"
                                    />
                                    <div class="flex flex-col gap-y-2">
                                        <div class="flex items-center gap-x-4">
                                            <img
                                                class="w-fit h-8"
                                                src="@/assets/images/play-now/vip/vip-01.png"
                                                alt=""
                                            />
                                            <span class="text-left">
                                                123123123123
                                            </span>
                                        </div>
                                        <div
                                            class="flex items-center justify-between"
                                        >
                                            <span class="font-semibold">
                                                註冊時間：
                                            </span>
                                            <span>2025-01-09</span>
                                        </div>
                                    </div>
                                </li>
                                <li
                                    class="flex justify-center items-center gap-x-2 bg-friend bg-cover bg-center bg-no-repeat h-fit w-[320px] p-2 rounded-2xl"
                                >
                                    <img
                                        src="@/assets/images/play-now/avatar_01.png"
                                        alt=""
                                        class="w-fit h-16 border border-white rounded-full p-0.5"
                                    />
                                    <div class="flex flex-col gap-y-2">
                                        <div class="flex items-center gap-x-4">
                                            <img
                                                class="w-fit h-8"
                                                src="@/assets/images/play-now/vip/vip-01.png"
                                                alt=""
                                            />
                                            <span class="text-left">
                                                123123123123
                                            </span>
                                        </div>
                                        <div
                                            class="flex items-center justify-between"
                                        >
                                            <span class="font-semibold">
                                                註冊時間：
                                            </span>
                                            <span>2025-01-09</span>
                                        </div>
                                    </div>
                                </li>
                                <li
                                    class="flex justify-center items-center gap-x-2 bg-friend bg-cover bg-center bg-no-repeat h-fit w-[320px] p-2 rounded-2xl"
                                >
                                    <img
                                        src="@/assets/images/play-now/avatar_01.png"
                                        alt=""
                                        class="w-fit h-16 border border-white rounded-full p-0.5"
                                    />
                                    <div class="flex flex-col gap-y-2">
                                        <div class="flex items-center gap-x-4">
                                            <img
                                                class="w-fit h-8"
                                                src="@/assets/images/play-now/vip/vip-01.png"
                                                alt=""
                                            />
                                            <span class="text-left">
                                                123123123123
                                            </span>
                                        </div>
                                        <div
                                            class="flex items-center justify-between"
                                        >
                                            <span class="font-semibold">
                                                註冊時間：
                                            </span>
                                            <span>2025-01-09</span>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                            <Pagination /> -->
                        </template>
                    </SectionContent>

                    <div class="flex flex-col gap-y-2 text-left pb-4">
                        <div>
                            <span class="text-3xl font-bold pl-8">
                                活動方式
                            </span>
                        </div>
                        <SectionContent>
                            <template #content>
                                <p class="text-lg pl-8 leading-loose mb-2">
                                    活動分為五個階段，每階段將公佈專屬積分獲取條件，期間內完成條件即可累積積分。
                                    <br />
                                    積分在每個階段結束後不會清空，而是帶入下個階段繼續計算，最終於活動結束時依總積分進行排行結算並發放獎勵。
                                </p>

                                <div
                                    v-for="(event, index) in events"
                                    :key="`event__${index}`"
                                    class="flex flex-col gap-y-2"
                                >
                                    <span class="text-2xl font-bold pl-4">
                                        {{ event.name }}
                                    </span>
                                    <p
                                        v-for="(
                                            description, index
                                        ) in event.descriptions"
                                        :key="`description__${index}`"
                                        class="pl-8 text-lg"
                                    >
                                        {{ description }}
                                    </p>
                                    <div
                                        class="w-full xs:w-2/5 border mx-auto rounded-2xl overflow-hidden mb-10"
                                    >
                                        <table
                                            class="table-auto w-full text-center text-white"
                                            :class="event.style"
                                        >
                                            <thead>
                                                <tr>
                                                    <th
                                                        class="border-r border-white py-3 font-bold text-xl"
                                                    >
                                                        名次範圍
                                                    </th>
                                                    <th
                                                        class="font-bold text-xl"
                                                    >
                                                        獎勵
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr
                                                    v-for="(
                                                        reward, rIndex
                                                    ) in event.rewards"
                                                    :key="`reward__${rIndex}`"
                                                >
                                                    <td
                                                        class="border-r border-t border-white py-3 text-lg text-shadow-md"
                                                    >
                                                        {{ reward.rankRange }}
                                                    </td>
                                                    <td
                                                        class="border-t border-white text-lg text-shadow-md"
                                                    >
                                                        {{ reward.reward }}
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </template>
                        </SectionContent>
                    </div>
                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">注意事項</span>
                        <SectionContent>
                            <template #content>
                                <div
                                    class="flex flex-col gap-y-4 pl-4 text-lg leading-loose"
                                >
                                    <ul class="list-decimal pl-4">
                                        <li>
                                            積分數據將於隔日 00:00
                                            更新，積分僅在官方網站公布。
                                        </li>
                                        <li>
                                            排行榜於每階段結束後次日公告，請玩家即時查詢自身名次。
                                        </li>
                                        <li>
                                            所有虛擬獎勵皆會在公布排名後，1
                                            個工作日內發放至遊戲內，請於公告後確認。
                                        </li>
                                        <li>
                                            若有不正當行為（如套利、重複申請），官方將取消資格，並回收相關資產。
                                        </li>
                                        <li>
                                            官方保留活動修改、終止或取消的權利，最終解釋權歸金金財寶娛樂城所有。
                                        </li>
                                    </ul>
                                    <div class="flex flex-col gap-y-2">
                                        <span class="font-bold text-xl">
                                            還有問題？
                                        </span>
                                        <span>
                                            加入
                                            <a
                                                href="https://lin.ee/3ysUKiO"
                                                target="_blank"
                                            >
                                                官方客服（@9453vip）
                                            </a>
                                            ，我們將竭誠為您服務！
                                        </span>
                                        <span>
                                            立即參與，開啟屬於您的財運新篇章！
                                        </span>
                                    </div>
                                </div>
                            </template>
                        </SectionContent>
                    </div>
                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold text-indigo-900 pl-4">
                            領獎辦法
                        </span>
                        <SectionContent>
                            <template #content>
                                <ul
                                    class="list-decimal pl-8 text-lg leading-loose"
                                >
                                    <li>
                                        參與本活動的玩家需至【
                                        <a
                                            href="https://www.facebook.com/goldent9453/"
                                            target="_blank"
                                            class="text-blue-600 underline underline-offset-2 font-bold"
                                        >
                                            金金財寶娛樂城官方FB 粉絲團
                                        </a>
                                        】 及【
                                        <a
                                            href="https://www.instagram.com/goldent9453/"
                                            target="_blank"
                                            class="text-blue-600 underline underline-offset-2 font-bold"
                                        >
                                            金金財寶娛樂城官方IG 粉絲團
                                        </a>
                                        】 按讚及追踪方可獲得領獎資格。
                                    </li>
                                    <li>
                                        實體獎勵得獎者應於公布抽獎結果始算，15
                                        日內主動聯繫客服（
                                        <a
                                            href="https://lin.ee/3ysUKiO"
                                            target="_blank"
                                            class="text-blue-600 underline underline-offset-2 font-bold"
                                        >
                                            LINE官方：@9453vip
                                        </a>
                                        ）進行兌獎，如超過兌獎截止時間，將視同放棄得獎資格。
                                    </li>
                                    <li>
                                        得獎者需與該帳號實名認證資料相符，若不符將喪失領獎資格！請玩家填寫個人資料時務必填寫正確，以免影響您的領獎權益。
                                    </li>
                                    <li>
                                        得獎者當月獲得之贈品或獎金價值（商品定價）合計若超過20,000元，依法須繳納10%機會中獎所得稅。現金獎得獎者，獎金將扣除10%所得稅額後發放。贈品得獎者，將於匯款10%所得稅額後，始寄發贈品。
                                    </li>
                                    <li>
                                        得獎者如為非中華民國境內居住之個人，競技競賽機會中獎獎金或給予按給付全額一律要扣繳20%（得獎者在中華民國境內無住所，且於一課稅年度內在中華民國境內居留合計未滿183天之外僑，應依同法第73條第1項規定就源扣繳）。
                                        <a
                                            href="https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340028"
                                            target="_blank"
                                            class="text-blue-600 underline underline-offset-2 font-bold"
                                        >
                                            ★ 全國法規資料庫-各類所得扣繳率標準
                                        </a>
                                    </li>
                                    <li>
                                        官方會自動扣除必要費用（如：銀行匯費、手續費……等）後，才為玩家實際領到金額，且僅受理得獎選手個人的匯款帳戶，不得以其他人之匯款帳戶辦理申請！
                                    </li>
                                    <li>
                                        參賽玩家利用不當舞弊行為獲得積分，若經發現，將刪除其資格，並依遊戲規範處理。刪除資格後，後方玩家名次將不進行遞補。
                                    </li>
                                    <li>
                                        本活動中獎獎項不得轉讓、亦不得兌換現金或其他商品，本公司保留更換等值贈品及變更活動內容或終止活動的權利。
                                    </li>
                                    <li>
                                        若因得獎者提供的聯絡資料有誤或不完整，導致寄出的獎品遭退回或遺失時，恕官方不再補寄，且不負擔後續任何損失或賠償責任。
                                    </li>
                                </ul>
                            </template>
                        </SectionContent>
                    </div>
                </div>
            </div>
        </section>
    </section>
</template>
