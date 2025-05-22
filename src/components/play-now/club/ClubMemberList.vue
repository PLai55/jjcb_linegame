<script setup>
import { memberList } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { usePoup } from '@/composables/usePopup';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { format } from 'date-fns';
import { computed, onMounted, ref } from 'vue';
import ClubRoleSettingPopup from '../popup/club/ClubRoleSettingPopup.vue';

const props = defineProps({
    activeTabProp: Number
});

const { getAvatar } = useAvatarStore();
const { officialProfile } = useUserInfoStore();
const { open } = usePoup();

const members = ref([]);

const openRoleSetting = (member) => {
    open(ClubRoleSettingPopup, {
        selectedMember: member,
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
    <div class="max-w-430 px-4">
        <ul class="flex flex-col gap-y-2">
            <li
                v-for="member in members"
                :key="member.id"
                class="flex bg-[#39292D] p-2 gap-1 justify-between items-center rounded"
            >
                <div class="flex w-full justify-between">
                    <div class="flex gap-2 items-center">
                        <img
                            class="w-10 h-10 rounded-full"
                            :src="getAvatar(member.user_seq_id, member.avatar)"
                            alt=""
                        />
                        <div class="w-full flex flex-col">
                            <div class="text-left">
                                <span class="text-white text-sm">
                                    {{ member.nickname }}
                                </span>
                            </div>
                            <div class="flex gap-2 items-center">
                                <div
                                    class="text-[#452201] font-bold bg-[#FCCA43] px-2 rounded text-sm"
                                >
                                    VIP{{ member.vip }}
                                </div>
                                <div
                                    class="text-white flex items-center gap-1 text-sm whitespace-nowrap"
                                >
                                    <span
                                        v-if="member.is_online"
                                        class="w-3 h-3 bg-[#0BE039] rounded-full inline-block"
                                    ></span>
                                    <span
                                        v-else
                                        class="w-3 h-3 bg-[#BF2A23] rounded-full inline-block"
                                    ></span>
                                    <span v-if="member.is_online">在線</span>
                                    <span v-else>離線</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-if="activeTabProp === 0">
                        <div class="text-white text-sm">最後登入</div>
                        <div class="text-white text-sm">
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
                            <div class="text-white text-sm">
                                階級
                                {{ member.user_seq_id }}
                            </div>
                            <div
                                class="text-[#FCCA43] text-sm whitespace-nowrap"
                                v-if="member.is_leader"
                            >
                                會長
                            </div>
                            <div
                                class="text-[#FCCA43] text-sm whitespace-nowrap"
                                v-else-if="member.is_vice_leader"
                            >
                                副會長
                            </div>
                            <div
                                class="text-[#FCCA43] text-sm whitespace-nowrap"
                                v-else
                            >
                                一般會員
                            </div>
                        </div>
                        <ClubButton
                            v-if="!isSelf(member.user_seq_id) && isEditable"
                            type="primary"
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
