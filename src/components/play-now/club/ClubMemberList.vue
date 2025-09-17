<script setup>
import { memberList } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { useDynamicPopup } from '@/composables/useDynamicPopup';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { format } from 'date-fns';
import { computed, onMounted, ref, watch, inject } from 'vue';
import ClubRoleSettingPopup from '../popup/club/ClubRoleSettingPopup.vue';
import userAvatarFrame from '@/assets/images/play-now/user-avatar-frame.png';
import Dropdown from '../other/Dropdown.vue';
import { clubContribution } from '@/api/club';
import { formatWithCommas } from '@/utils/common';
import {
    subDays,
    startOfDay,
    endOfDay,
    startOfWeek,
    endOfWeek,
    startOfMonth
} from 'date-fns';
import constant from '@/utils/constant';
import { useReminderPopup } from '@/composables/useReminderPopup';

const props = defineProps({
    activeTabProp: Number
});

const { showReminder } = useReminderPopup();
const { getAvatar } = useAvatarStore();
const { officialProfile } = useUserInfoStore();
const { openPopup } = useDynamicPopup();
const members = ref([]);
const defaultMemberLsit = ref([]);
const RankingMemberList = ref([]);
const activedDropdownItem = ref(null);
const dropdownItems = [
    {
        label: '昨日',
        startTime: subDays(startOfDay(new Date()), 1),
        endTime: subDays(endOfDay(new Date()), 1)
    },
    {
        label: '本週',
        startTime: startOfWeek(new Date(), { weekStartsOn: 1 }),
        endTime: endOfWeek(new Date(), { weekStartsOn: 1 })
    },
    {
        label: '上週',
        startTime: startOfWeek(subDays(new Date(), 7), { weekStartsOn: 1 }),
        endTime: endOfWeek(subDays(new Date(), 7), { weekStartsOn: 1 })
    },
    {
        label: '本月',
        startTime: startOfMonth(new Date()),
        endTime: new Date()
    }
];

const openRoleSetting = (member) => {
    const role = member.is_leader
        ? '會長'
        : member.is_vice_leader
          ? '副會長'
          : '一般會員';

    openPopup(ClubRoleSettingPopup, {
        selectedMember: member,
        currentRole: role,
        onRefresh: async () => {
            await getMemberList();
        }
    });
};

const isSelf = (id) => {
    return officialProfile.seqUserId === id;
};

const isEditable = computed(() => {
    const isSelfLeader = members.value.find(
        (m) => m.user_seq_id === officialProfile.seqUserId && m.is_leader
    );
    return isSelfLeader !== null;
});

const getMemberList = async () => {
    showLoading();
    try {
        const result = await memberList();

        const { data } = result.data;
        const list = data.members.sort((a, b) => {
            if (a.is_leader) return -1;
            if (b.is_leader) return 1;
            if (a.is_vice_leader) return -1;
            if (b.is_vice_leader) return 1;

            return 0;
        });

        if (list && list.length !== 0) {
            defaultMemberLsit.value = list;
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

const handleSearch = async () => {
    if (!activedDropdownItem.value) {
        await showReminder('請選擇日期!');
        return;
    }
    RankingMemberList.value = [];
    const payload = {
        club_id: officialProfile.clubId,
        limit: 100,
        start_time: activedDropdownItem.value.startTime,
        end_time: activedDropdownItem.value.endTime
    };
    try {
        const res = await clubContribution(payload);
        const { code, data } = res.data;
        if (code === constant.ResponseCode.Success) {
            if (data.length > 0) {
                const memberMap = new Map(
                    data.map((m) => [m.user_id, m.add_amount])
                );
                const list = defaultMemberLsit.value.map((m) => ({
                    ...m,
                    add_amount: memberMap.get(m.user_id) || 0
                }));
                RankingMemberList.value = list.sort(
                    (a, b) => (b.add_amount || 0) - (a.add_amount || 0)
                );
                members.value = RankingMemberList.value;
            } else {
                members.value = [];
            }
        }
    } catch (err) {
        console.error(err);
    }
};

watch(
    () => props.activeTabProp,
    (newTab) => {
        activedDropdownItem.value = null;
        if (newTab !== 2) {
            members.value = defaultMemberLsit.value;
        }
    }
);
onMounted(async () => {
    await getMemberList();
    members.value = defaultMemberLsit.value;
});
</script>

<template>
    <div class="max-w-430 px-4 club-member-list pt-[0.4rem]">
        <div
            v-if="activeTabProp === 2"
            class="w-full px-1 min-[420px]:px-5 py-3"
        >
            <div
                class="bg-[#E0CCC0] rounded-[16px] flex gap-x-5 justify-center items-center py-4"
            >
                <Dropdown
                    :dropdown-list="dropdownItems"
                    :bg-color="'#9A5D2A'"
                    v-model="activedDropdownItem"
                    @select=""
                />
                <ClubButton
                    text="搜尋"
                    size="sm"
                    type="confirm"
                    @click="handleSearch"
                />
            </div>
        </div>
        <ul
            v-if="members"
            class="px-1 py-2 overflow-y-auto flex flex-col gap-y-3 min-[420px]:px-5 mx-auto remove-default-scrollbar"
            :class="
                activeTabProp === 2 ? 'ranking-max-height' : 'normal-max-height'
            "
        >
            <li
                v-for="member in members"
                :key="member.id"
                class="flex bg-white p-2 gap-1 justify-between items-center rounded club-info-board"
                style="padding: 0.5rem"
            >
                <div
                    class="flex w-full"
                    :class="
                        activeTabProp === 2
                            ? 'justify-start gap-x-4'
                            : 'justify-between'
                    "
                >
                    <div class="flex gap-2 items-center">
                        <div class="relative">
                            <img
                                class="w-[60px] h-[43px] rounded-full"
                                :src="
                                    getAvatar(member.user_seq_id, member.avatar)
                                "
                                alt=""
                            />
                            <img
                                :src="userAvatarFrame"
                                alt="公會圖片外框"
                                class="w-[45px] h-[44px] rounded-full absolute top-0 left-0 z-1"
                            />
                        </div>
                        <div class="w-full flex flex-col">
                            <div class="text-left">
                                <span class="text-[#333333] text-sm">
                                    {{ member.nickname }}
                                </span>
                            </div>
                            <div class="flex gap-2 items-center">
                                <div
                                    class="text-[#333333] font-bold bg-gradient-to-b from-[#FFE991] via-[#FFD135] to-[#FFED95] px-2 rounded text-sm"
                                >
                                    VIP{{ member.vip }}
                                </div>
                                <div
                                    class="text-[#333333]e flex items-center gap-1 text-sm whitespace-nowrap"
                                >
                                    <span
                                        v-if="member.is_online"
                                        class="w-3 h-3 bg-[#0BE039] rounded-full inline-block"
                                    ></span>
                                    <span
                                        v-else
                                        class="w-3 h-3 bg-[#BF2A23] rounded-full inline-block"
                                    ></span>
                                    <span
                                        v-if="member.is_online"
                                        class="text-[#63BF4A]"
                                    >
                                        在線
                                    </span>
                                    <span class="text-[#CA3045]" v-else>
                                        離線
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-if="activeTabProp === 0">
                        <div class="text-[#666666] text-sm">最後登入</div>
                        <div class="text-[#666666] text-sm">
                            {{
                                format(
                                    member.last_login_time,
                                    'yyyy-MM-dd HH:mm'
                                )
                            }}
                        </div>
                    </div>
                    <div
                        class="flex ml-auto w-32 text-center items-center gap-2"
                        v-else-if="activeTabProp === 1"
                    >
                        <div class="min-w-14">
                            <div class="text-[#666666] text-sm">階級</div>
                            <div
                                class="text-[#CA3045] text-sm whitespace-nowrap"
                                v-if="member.is_leader"
                            >
                                會長
                            </div>
                            <div
                                class="text-[#CA3045] text-sm whitespace-nowrap"
                                v-else-if="member.is_vice_leader"
                            >
                                副會長
                            </div>
                            <div
                                class="text-[#CA3045] text-sm whitespace-nowrap"
                                v-else
                            >
                                一般會員
                            </div>
                        </div>
                        <ClubButton
                            v-if="!isSelf(member.user_seq_id) && isEditable"
                            type="confirm"
                            text="調整"
                            class="ml-auto"
                            @click="openRoleSetting(member)"
                        />
                    </div>
                    <div v-else class="flex flex-col gap-y-1">
                        <p class="text-sm text-[#333333]">回饋貢獻值總額</p>
                        <div
                            class="w-full flex gap-x-2 items-center text-[#666666] text-semibold"
                        >
                            <img
                                src="@/assets/images/play-now/icon-coin-01.webp"
                                alt="金幣圖案"
                            />
                            <span>
                                {{ formatWithCommas(member.add_amount, 2) }}
                            </span>
                        </div>
                    </div>
                </div>
            </li>
        </ul>
        <div
            v-if="members.length === 0"
            class="w-full text-center text-[900] text-[#666666]"
        >
            查無紀錄!
        </div>
    </div>
</template>
<style scoped>
.club-member-list {
    position: relative;
    margin: 0 auto;
    ul {
        overflow: auto;
        padding-bottom: 20px;
    }
    &::after {
        content: '';
        border-radius: 16px;
        width: 75%;
        height: 2px;
        position: absolute;
        top: 0px;
        left: 50%;
        transform: translateX(-50%);
        background-image: linear-gradient(
            to right,
            #d3c89700,
            #c19b87,
            #fffae200
        );
    }
}
.ranking-max-height {
    max-height: calc(100vh - 300px);
}
.normal-max-height {
    max-height: calc(100vh - 210px);
}
</style>
