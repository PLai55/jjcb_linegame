<script setup>
import { memberList } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { useDynamicPopup } from '@/composables/useDynamicPopup';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { format } from 'date-fns';
import { computed, onMounted, ref } from 'vue';
import ClubRoleSettingPopup from '../popup/club/ClubRoleSettingPopup.vue';
import userAvatarFrame from '@/assets/images/play-now/user-avatar-frame.png';

const props = defineProps({
    activeTabProp: Number
});

const { getAvatar } = useAvatarStore();
const { officialProfile } = useUserInfoStore();
const { openPopup } = useDynamicPopup();

const members = ref([]);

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
            members.value = list;
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
};

onMounted(async () => {
    await getMemberList();
});
</script>

<template>
    <div class="max-w-430 px-4 club-member-list pt-[0.4rem]">
        <ul
            class="px-1 py-3 overflow-y-auto flex flex-col gap-y-3 min-[420px]:px-5 mx-auto remove-default-scrollbar"
        >
            <li
                v-for="member in members"
                :key="member.id"
                class="flex bg-white p-2 gap-1 justify-between items-center rounded club-info-board"
                style="padding: 0.5rem"
            >
                <div class="flex w-full justify-between">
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
                </div>
            </li>
        </ul>
    </div>
</template>
<style scoped>
.club-member-list {
    position: relative;
    margin: 0 auto;
    ul {
        overflow: auto;
        max-height: calc(100vh - 220px);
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
</style>
