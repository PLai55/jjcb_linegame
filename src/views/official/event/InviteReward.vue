<script setup>
import { invite, listForEvent } from '@/api/event';
import EventRewrdTable from '@/components/official/event/EventRewrdTable.vue';
import EventTimeRange from '@/components/official/event/EventTimeRange.vue';
import SectionContent from '@/components/official/event/SectionContent.vue';
import Pagination from '@/components/official/Pagination.vue';
import { useClipboard } from '@/composables/useClipboard';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { format } from 'date-fns';
import { Copy } from 'lucide-vue-next';
import { storeToRefs } from 'pinia';
import { computed, onMounted, reactive, ref } from 'vue';

const events = [
    {
        name: '活動一. 邀好友註冊，每位最高賺 5,000 寶幣！',
        descriptions: [
            '只要邀請好友註冊並綁定自己的邀請碼成功，即可獲得 寶幣 獎勵！'
        ],
        tableHead: ['成功邀請人數', '獎勵內容'],
        rewards: [
            { range: '1 ~ 5 位好友', reward: '1,000 寶幣 / 人' },
            { range: '6 ~ 10 位好友', reward: '1,500 寶幣 / 人' },
            { range: '11 ~ 15 位好友', reward: '2,500 寶幣 / 人' },
            { range: '16 ~ 20 位好友', reward: '5,000 寶幣 / 人' }
        ],
        example: [
            {
                label: '範例：',
                items: [
                    '晶晶成功邀請了 8 位朋友註冊，每位朋友成功註冊後，他將獲得：',
                    '1. 前 5 位朋友：1,000 寶幣 / 人 → 共可獲得 5,000 寶幣。',
                    '2. 第 6 ~ 8 位朋友：1,500 寶幣/人 → 共可獲得 4,500 寶幣。',
                    '3. 總共獲得：9,500 寶幣。'
                ]
            }
        ]
    },
    {
        name: '活動二. 好友儲值滿千，再賺 3,000 寶幣！',
        descriptions: [
            '好友累計儲值達到指定金額，邀請人可獲得額外 寶幣 獎勵！'
        ],
        tableHead: ['好友儲值條（NT$）', '獎勵內容'],
        rewards: [
            {
                range: '好友首次儲值滿NT$ 100 元（含）以上',
                reward: '200 寶幣 / 人'
            },
            {
                range: '好友累計儲值滿NT$ 1,000 元（含）以上',
                reward: '3,000 寶幣 / 人'
            }
        ],
        example: [
            {
                label: '範例1：',
                items: [
                    '晶晶的朋友阿財第一次儲值 50 元；之後又再儲值 50 元，因為未達成活動門檻，故晶晶無法獲得活動獎勵。',
                    '後續阿財一次儲值 150 元，因為達到單筆儲值滿 100 元的門檻，晶晶可獲得 200 寶幣。'
                ]
            },
            {
                lable: '範例2：',
                items: [
                    '如果阿財之後又陸續累計儲值 850 元，因為達到 1,000 元門檻，小明可額外獲得 3,000 寶幣。'
                ]
            }
        ]
    },
    {
        name: '活動三. 綁定邀請碼，馬上獲得 100,000 幸運幣！',
        descriptions: ['只要成功綁定好友邀請碼，即可馬上獲得 100,000 幸運幣！'],
        example: [
            {
                label: '範例：',
                items: [
                    '阿財在官網輸入了晶晶的邀請碼，成功綁定後，阿財可立即獲得 100,000 幸運幣'
                ]
            }
        ]
    }
];

const { getAvatar } = useAvatarStore();
const { copyToClipboard } = useClipboard();
const { isLoggin, officialProfile } = storeToRefs(useUserInfoStore());

const bindInviteCode = ref(officialProfile.value.bindInviteCode);
const inviteList = ref([]);

const pageInfo = reactive({ pageSize: 12, currentPage: 1 });

const inviteCount = computed(() => {
    const inviteLimit = 20;
    return inviteList.value.length < inviteLimit
        ? inviteList.value.length
        : inviteLimit;
});

const paginatedList = computed(() => {
    const start = (pageInfo.currentPage - 1) * pageInfo.pageSize;
    const end = start + pageInfo.pageSize;
    return inviteList.value.slice(start, end);
});

async function getInviteList() {
    try {
        const result = await listForEvent();

        const { code, data } = result.data;
        if (code === constant.ResponseCode.Success) {
            const list = data.map((item) => {
                return {
                    ...item,
                    create_at: format(item.create_at, 'yyyy/MM/dd')
                };
            });

            inviteList.value = list;
        }
    } catch (error) {
        console.error(error);
    }
}

async function submitBindInviteCode() {
    const isConfirm = confirm(
        '注意！邀請碼提交後將無法修改！請確認邀請碼無誤！'
    );

    if (!isConfirm) {
        return;
    }
    try {
        const result = await invite({ invite_code: bindInviteCode.value });

        const { code } = result.data;

        if (code === constant.ResponseCode.Success) {
            alert('邀請碼綁定成功！');
            officialProfile.value.bindInviteCode = bindInviteCode.value;
            isInviteCodeEditable.value = false;

            await getInviteList();
        }
    } catch (err) {
        const errorCode = err.response.data.code;
        alert(`${constant.ErrorCodeMessage[errorCode]}`);
    }
}

onMounted(async () => {
    if (isLoggin.value) {
        await getInviteList();
    }
});
</script>
<template>
    <section class="2xl:w-4/5 flex flex-col xl:flex-row mx-auto gap-x-4 px-4">
        <div class="w-full flex flex-col gap-y-4">
            <EventTimeRange
                :start-time="'即日起'"
                :end-time="'2025/12/31 23:59:59'"
            />
            <div
                class="bg-gradient-purpleBlush border-2 border-lavenderBlush rounded-xl p-4 flex flex-col gap-y-2"
            >
                <template v-if="isLoggin">
                    <div class="flex flex-col gap-y-4">
                        <div
                            class="w-full flex flex-col gap-y-2 xs:flex-row gap-x-4 items-center"
                        >
                            <div
                                class="xs:w-1/2 flex flex-col xs:flex-row items-center gap-2"
                            >
                                <span class="text-3xl font-bold">
                                    我的邀請碼
                                </span>
                                <span
                                    class="py-1 rounded-2xl w-full xs:w-1/2 text-center text-lg bg-lightLavender text-dustyPurple"
                                >
                                    {{ officialProfile.inviteCode }}
                                </span>
                                <Copy
                                    :size="32"
                                    class="cursor-pointer border rounded-md p-1"
                                    @click="
                                        copyToClipboard(
                                            officialProfile.inviteCode,
                                            '邀請碼已複製！'
                                        )
                                    "
                                ></Copy>
                            </div>
                            <div class="flex flex-col xs:flex-row gap-2">
                                <input
                                    type="text"
                                    placeholder="輸入邀請碼"
                                    class="p-1 rounded-lg text-center"
                                    v-model="bindInviteCode"
                                    :disabled="
                                        officialProfile.bindInviteCode !== ''
                                    "
                                />

                                <button
                                    type="button"
                                    class="bg-indigo-400 text-white font-bold rounded-lg px-2 py-1 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                    :disabled="
                                        officialProfile.bindInviteCode !== ''
                                    "
                                    @click="submitBindInviteCode"
                                >
                                    確認
                                </button>
                            </div>
                        </div>
                        <div
                            class="flex flex-col xs:flex-row xs:items-center xs:gap-x-2 text-left"
                        >
                            <span class="font-bold text-3xl">受邀列表</span>
                            <small class="text-base">
                                {{ `(邀請獎勵領取次數 ${inviteCount}  / 20)` }}
                            </small>
                        </div>
                    </div>

                    <SectionContent #content>
                        <span
                            v-if="!inviteList.length"
                            class="text-center text-gray-200"
                        >
                            目前還沒有邀請好友呢！快去邀請你的好友一起加入吧！
                        </span>
                        <ul
                            v-else
                            class="xs:p-4 grid xs:grid-cols-3 flex-wrap gap-4"
                        >
                            <li
                                v-for="f in paginatedList"
                                :key="f.user_seq_id"
                                class="flex items-center gap-x-2 bg-friend bg-cover bg-center bg-no-repeat h-fit px-4 py-2 rounded-2xl"
                            >
                                <img
                                    alt=""
                                    class="w-16 xs:w-fit h-16 border border-white rounded-full p-0.5"
                                    :src="getAvatar(f.user_seq_id, f.avatar)"
                                />
                                <div class="flex flex-col">
                                    <span class="text-left font-bold">
                                        {{ f.nickname }}
                                    </span>
                                    <span class="text-sm text-left font-bold">
                                        註冊時間：{{
                                            format(f.create_at, 'yyyy/MM/dd')
                                        }}
                                    </span>
                                </div>
                            </li>
                        </ul>
                        <Pagination
                            v-if="inviteList.length > pageInfo.pageSize"
                            v-model="pageInfo.currentPage"
                            :total-length="inviteList.length"
                            :page-size="pageInfo.pageSize"
                        />
                    </SectionContent>
                </template>
                <div class="flex flex-col gap-y-2 text-left pb-4">
                    <div>
                        <span class="text-3xl font-bold pl-8">活動方式</span>
                    </div>
                    <SectionContent>
                        <template #content>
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
                                    v-if="event?.rewards?.length"
                                    class="w-full xs:w-3/5 border rounded-2xl overflow-hidden mb-10"
                                >
                                    <EventRewrdTable
                                        :table-head="event.tableHead"
                                        :table-data="event.rewards"
                                    />
                                </div>
                                <div class="text-indigo-600 mb-4">
                                    <div
                                        v-for="(ex, index) in event.example"
                                        :key="`ex__${index}`"
                                    >
                                        {{ ex.label }}

                                        <p
                                            v-for="(exItem, index) in ex.items"
                                            :key="`exIndex__${index}`"
                                            class="pl-8"
                                        >
                                            {{ exItem }}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </SectionContent>

                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">注意事項</span>
                        <SectionContent>
                            <template #content>
                                <div
                                    class="flex flex-col gap-y-4 pl-4 text-lg leading-loose"
                                >
                                    <ul class="list-decimal pl-4">
                                        <li>
                                            受邀好友需完成手機驗證、並至官網綁定推薦人邀請碼，方可符合活動條件。
                                        </li>
                                        <li>
                                            受邀好友綁定邀請碼前的儲值金額，將不計入活動獎勵計算，綁定後的儲值才符合活動資格。
                                        </li>
                                        <li>
                                            受邀好友首次達到活動指定門檻的儲值，方視為完成活動條件，推薦人此時才能獲得對應獎勵。
                                        </li>
                                        <li>
                                            娛樂城保留活動最終解釋權，如發現異常行為
                                            (如大量人頭帳號、異常IP、同設備註冊等)，平台有權取消獎勵並凍結帳戶。
                                        </li>
                                        <li>
                                            金金財寶娛樂城保留隨時調整或終止本活動的權利，相關變更將公告於官網，恕不另行通知。
                                        </li>
                                    </ul>
                                </div>
                            </template>
                        </SectionContent>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
