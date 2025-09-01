<script setup>
import { invite, listForEvent } from '@/api/event';
import EventPharse from '@/components/official/event/EventPharse.vue';
import SectionContent from '@/components/official/event/SectionContent.vue';
import Table from '@/components/official/event/Table.vue';
import Pagination from '@/components/official/Pagination.vue';
import { useClipboard } from '@/composables/useClipboard';
import router from '@/router';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import { format, startOfDay } from 'date-fns';
import { Copy } from 'lucide-vue-next';
import { storeToRefs } from 'pinia';
import { computed, onMounted, reactive, ref } from 'vue';

const eventTable = [
    {
        tableHead: ['成功推薦人數', '獎勵內容'],
        rewards: [
            { rankRange: '1~5人', reward: '1,000寶幣/1人' },
            { rankRange: '6~10人', reward: '1,500寶幣/1人' },
            { rankRange: '11~15人', reward: '2,500寶幣/1人' },
            { rankRange: '16~20人', reward: '5,000寶幣/1人' }
        ]
    },
    {
        tableHead: ['成功推薦總人數', '獲得寶幣總數'],
        rewards: [
            { rankRange: '5人', reward: '5,000寶幣' },
            { rankRange: '10人', reward: '12,500寶幣' },
            { rankRange: '15人', reward: '25,000寶幣' },
            { rankRange: '20人', reward: '50,000寶幣' }
        ]
    },
    {
        tableHead: ['被推薦人儲值單筆/累計', '推薦人獎勵內容'],
        rewards: [
            {
                rankRange: '好友首次單筆儲值NT$100元(含)以上',
                reward: '200寶幣/1人'
            },
            {
                rankRange: '好友累計儲值滿NT$1,000元(含)以上',
                reward: '再拿3,000寶幣/1人'
            }
        ]
    }
];

const eventPhase = reactive([
    {
        step: 1,
        isLock: true,
        isExpired: false,
        name: '第一階段',
        startTime: '2025-07-01 00:00:00',
        endTime: '2025-07-14 23:59:59'
    },
    {
        step: 2,
        isLock: true,
        isExpired: false,
        startTime: '2025-07-15 00:00:00',
        endTime: '2025-07-31 23:59:59',
        name: '第二階段'
    },
    {
        step: 3,
        isLock: true,
        isExpired: false,
        name: '第三階段',
        startTime: '2025-08-01 00:00:00',
        endTime: '2025-08-14 23:59:59'
    },
    {
        step: 4,
        isLock: true,
        isExpired: false,
        name: '第四階段',
        startTime: '2025-08-15 00:00:00',
        endTime: '2025-08-31 23:59:59'
    },
    {
        step: 5,
        isLock: true,
        isExpired: false,
        name: '第五階段',
        startTime: '2025-09-01 00:00:00',
        endTime: '2025-09-14 23:59:59'
    },
    {
        step: 6,
        isLock: true,
        isExpired: false,
        name: '第六階段',
        startTime: '2025-09-14 00:00:00',
        endTime: '2025-09-30 23:59:59'
    }
]);

const { getAvatar } = useAvatarStore();
const { copyToClipboard } = useClipboard();
const { isLoggin, officialProfile, dialog } = storeToRefs(useUserInfoStore());

const activePhase = ref(null);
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
        const { startTime, endTime } = eventPhase[activePhase.value];
        const formatStartTime = format(
            startOfDay(startTime),
            "yyyy-MM-dd'T'HH:mm:ss'Z'"
        );
        const formatEndTime = format(
            startOfDay(endTime),
            "yyyy-MM-dd'T'HH:mm:ss'Z'"
        );

        const result = await listForEvent({
            start_time: formatStartTime,
            end_time: formatEndTime
        });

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

const goPersonCenter = () => {
    if (isLoggin.value) {
        router.push('/personal-center');
    } else {
        dialog.value.register = true;
    }
};

onMounted(async () => {
    if (isLoggin.value) {
        await getInviteList();
    }
});
</script>
<template>
    <section class="2xl:w-4/5 flex flex-col xl:flex-row mx-auto gap-x-4 px-4">
        <div class="w-full flex flex-col gap-y-4">
            <EventPharse :pharseList="eventPhase" v-model="activePhase" />
            <div
                class="bg-wine-gradient text-[#7D523D] rounded-xl p-4 flex flex-col gap-y-2"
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
                                    class="p-1 rounded-lg text-black text-center"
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
                                {{ `（邀請成功次數：${inviteCount}）` }}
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
                                <div class="flex flex-col text-[#212121]">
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
                <div class="flex flex-col gap-y-2 text-left pb-4 text-white">
                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">活動簡介</span>
                        <SectionContent>
                            <template #content>
                                <p class="text-lg">
                                    《推薦王榜》是金金財寶娛樂城推出的會員邀請挑戰賽。玩家只要分享專屬推薦碼,邀請朋友完成註冊與儲值滿100元,即可獲得推薦積分。每期榜單結束時將依據推薦積分高低決定排名,贏得寶幣獎勵與金王積分,並有機會晉級總榜前十強!
                                </p>
                                <ul
                                    class="list-disc text-lg pl-8 leading-loose"
                                >
                                    <li>
                                        推薦王榜:分享專屬推薦碼,新用戶綁定並儲值滿100元即計一分;榜上20名贈送鉅額寶幣(不限定上榜積分)
                                    </li>
                                    <li>
                                        第一名: 50萬寶幣 + 金金財寶純金VIP卡
                                    </li>
                                    <li>第二名: 40萬寶幣</li>
                                    <li>第三名: 30萬寶幣</li>
                                    <li>第4名到第10名: 10萬寶幣</li>
                                    <li>第11名到第20名: 5萬寶幣</li>
                                </ul>
                            </template>
                        </SectionContent>
                    </div>

                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">參加資格</span>
                        <SectionContent>
                            <template #content>
                                <div
                                    class="w-2/3 bg-gradient-caramel border mx-auto rounded-2xl overflow-hidden mb-10"
                                >
                                    <table
                                        class="table-auto w-full text-center text-white"
                                    >
                                        <thead>
                                            <tr>
                                                <th
                                                    class="border-r border-white py-3 font-bold text-xl"
                                                >
                                                    身分
                                                </th>
                                                <th
                                                    class="border-r border-white py-3 font-bold text-xl"
                                                >
                                                    條件說明
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td
                                                    class="border-r border-t border-white py-3 text-lg text-shadow-md"
                                                >
                                                    推薦人
                                                </td>
                                                <td
                                                    class="border-r border-t border-white py-3 text-lg text-shadow-md"
                                                >
                                                    被推薦人
                                                </td>
                                            </tr>
                                            <tr>
                                                <td
                                                    class="border-r border-t border-white text-lg text-shadow-md"
                                                >
                                                    已註冊之有效會員帳號(無停權紀錄)
                                                </td>
                                                <td
                                                    class="border-t border-white text-lg text-shadow-md"
                                                >
                                                    活動期間內尚未輸入過他人推薦碼者（不限第一次遊戲者，尚未綁定過推薦碼即可視為有效人次）
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </template>
                        </SectionContent>
                    </div>

                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">活動內容</span>
                        <SectionContent>
                            <template #content>
                                <span class="text-lg">📝 推薦流程</span>
                                <ul
                                    class="list-decimal text-lg pl-8 leading-loose"
                                >
                                    <li>
                                        推薦人登入【金金財寶娛樂城官網】→ 前往
                                        <a
                                            class="cursor-pointer underline text-indigo-500"
                                            @click="goPersonCenter"
                                        >
                                            「帳號中心」
                                        </a>
                                        → 取得專屬推薦碼。
                                    </li>
                                    <li>
                                        分享推薦碼給親友(不限方式:社群、LINE、口頭皆可)。
                                    </li>
                                    <li>
                                        (被推薦人註冊帳號) →
                                        登入後前往「帳號設定」→ 輸入推薦碼 →
                                        儲值達100元(可累計儲值達標)即為有效推薦。
                                    </li>
                                </ul>
                                <span class="text-lg">🎯 積分認定</span>
                                <ul
                                    class="list-disc text-lg pl-8 leading-loose"
                                >
                                    <li>
                                        每一位成功被推薦者(符合綁碼(推薦碼)+儲值條件):+1積分
                                    </li>
                                    <li>
                                        活動期間內每帳號限綁定一組推薦碼，且不得更改，若需參與後續階段的推薦王榜活動，只需參與儲值即可視為積分計算有效人次，無須重新再次綁定推薦碼。
                                    </li>
                                    <li>
                                        每期排行榜將依據積分排序,於活動結束後公布排名。
                                    </li>
                                    <li>排行榜資訊於每日 00:00 自動更新</li>
                                </ul>
                                <span class="text-lg">
                                    📌 有效推薦條件需同時符合以下三點:
                                </span>
                                <ul
                                    class="list-decimal text-lg pl-8 leading-loose"
                                >
                                    <li>尚未輸入過推薦碼</li>
                                    <li>成功綁定推薦碼(僅限一次,不可更改)</li>
                                    <li>
                                        在活動期內完成最低儲值金額滿新台幣100元(可分次儲值)
                                    </li>
                                </ul>
                            </template>
                        </SectionContent>
                    </div>

                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">
                            活動時程與榜單統計
                        </span>
                        <SectionContent>
                            <template #content>
                                <ul
                                    class="list-disc text-lg pl-8 leading-loose"
                                >
                                    <li>
                                        每期活動時間:依主活動公告為準(如
                                        7/1–7/14、7/15–7/31 等)
                                    </li>
                                    <li>
                                        每期結束後隔日統計數據、核對有效帳號與儲值狀態,並於3日內公布榜單
                                    </li>
                                    <li>
                                        新一期榜單開始後積分將歸零重新計算,舊期成績不遞延
                                    </li>
                                    <li>
                                        每期榜單將於該賽段結束後2天,中午12:00 -
                                        13:00公告於官網及社 群媒體
                                    </li>
                                </ul>
                                <p class="text-lg">
                                    ✅舉例:7/1–7/14賽段,於7/16中午12:00 -
                                    13:00公告。
                                </p>
                            </template>
                        </SectionContent>
                    </div>

                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">注意事項</span>
                        <SectionContent>
                            <template #content>
                                <ul
                                    class="list-decimal text-lg pl-8 leading-loose"
                                >
                                    <li>
                                        推薦碼一經綁定即無法更改或取消,請務必確認輸入無誤。
                                        <ul>
                                            <li>
                                                。若輸入錯誤之無效碼,或綁定未完成即跳離頁面,皆視為無效推
                                                薦。
                                            </li>
                                            <li>
                                                。系統驗證後無法重新輸入,請玩家務必審慎操作。
                                            </li>
                                        </ul>
                                    </li>
                                    <li>
                                        系統將每日自動比對裝置、IP、帳號資訊,如發現異常或人為操控
                                        (如自推、同設備多帳號註冊),將直接排除該推薦紀錄,並視情況
                                        凍結參賽資格。
                                    </li>
                                    <li>
                                        活動主辦方將依據實際參與狀況,保留:
                                        <ul>
                                            <li>。要求玩家補交身份驗證資料</li>
                                            <li>。暫停或取消帳號參與資格</li>
                                            <li>
                                                。不定期進行資料清查與帳號審核的權利
                                            </li>
                                        </ul>
                                    </li>
                                    <li>
                                        本活動純屬品牌推廣與會員回饋,與賭博行為無關,請勿以營利性質
                                        進行宣傳或誤導參與。
                                    </li>
                                    <li>
                                        金金財寶娛樂城保留對本活動最終解釋、修改、暫停與終止權利,參
                                        與即視同同意所有規範條件。
                                    </li>
                                </ul>
                            </template>
                        </SectionContent>
                    </div>

                    <div class="flex flex-col text-left">
                        <span class="text-3xl font-bold pl-8">
                            同步加碼活動
                        </span>
                        <SectionContent>
                            <template #content>
                                <div class="flex flex-col gap-y-6">
                                    <div>
                                        <p class="text-xl">
                                            現在推薦好友註冊並成功綁定推薦碼,不只能參加排行榜,還能領「加
                                            碼寶幣獎勵」
                                            <br />
                                            趕快登入帳號中心複製你的推薦碼,把握每一個能幫你賺寶幣的好友!
                                        </p>
                                        <ul class="text-lg pl-8 leading-loose">
                                            <li>
                                                ✅ 舉例:推薦 20
                                                人,且每人單筆儲值超過(含) 100
                                                元,你就可以額外賺到5萬4000寶幣!
                                            </li>
                                            <li>
                                                ✅ 舉例:推薦 20 人,且每人儲值滿
                                                1000 元,你就可以額外賺到
                                                11萬4000寶幣!
                                            </li>
                                            <li>
                                                🎁 推薦就送,最高可賺 8,200
                                                寶幣/人!
                                            </li>
                                        </ul>
                                        <p class="text-lg">
                                            🔸 推薦越多,寶幣越爆! 只要成功推薦
                                            20 位好友註冊綁定,就能一路從 1,000
                                            拿到 5,000,總共 狂領 50,000 寶幣!
                                        </p>
                                    </div>
                                    <div class="flex flex-col gap-y-8">
                                        <Table
                                            class="w-full xs:w-2/3"
                                            :table-data="eventTable[0]"
                                        />
                                        <p>
                                            *推薦加碼寶幣獎勵上限為20位好友,第21位以上雖仍可綁定推薦碼與參加排行榜,但無額外推薦寶幣回饋。
                                        </p>
                                    </div>
                                    <div class="flex flex-col gap-y-8">
                                        <p class="text-xl">
                                            🔸【推薦數 × 寶幣總額】對照表
                                        </p>
                                        <Table
                                            class="w-full xs:w-2/3"
                                            :table-data="eventTable[1]"
                                        />
                                    </div>
                                    <div class="flex flex-col gap-y-8">
                                        <p class="text-xl">
                                            🔸還能多賺!只要你推薦的好友有儲值——你再賺一次!
                                            <br />
                                            備註:單筆滿 100 元才能拿 200 寶幣。
                                            儲值滿 1,000 元為「累計金額」
                                        </p>
                                        <Table
                                            class="w-full xs:w-2/3"
                                            :table-data="eventTable[2]"
                                        />
                                        <p>
                                            ＊200寶幣 與 3,000
                                            寶幣獎勵可疊加,但需符合單筆/累計條件
                                            <br />
                                            ＊推薦儲值加碼寶幣獎勵上限為20位好友,第21位以上雖仍可綁定推薦碼與參加排行榜,但
                                            無額外推薦寶幣回饋
                                        </p>
                                    </div>
                                </div>
                            </template>
                        </SectionContent>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
