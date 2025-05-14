<script setup>
import { ref, onMounted, computed } from 'vue';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useClubStore } from '@/stores/clubStore';
import GuildRoleSettingPopup from '@/components/play-now/popup/GuildPopup/GuildRoleSettingPopup.vue';
const GuildRoleSetting = ref(false);

const selectedMember = ref(null);
const opGuildRoleSettingPopup = (member) => {
    GuildRoleSetting.value = true;
    selectedMember.value = member;
};
const props = defineProps({
    activeTabProp: Number
});
const clubStore = useClubStore();
const { getAvatar } = useAvatarStore();
const memberList = computed(() => clubStore.memberList);
onMounted(() => {
    clubStore.fetchMemberList();
});
function formatDate(isoString) {
    const date = new Date(isoString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}
</script>

<template>
    <div class="max-w-[430px] px-6">
        <ul>
            <li
                v-for="member in memberList"
                :key="member.id"
                class="flex bg-[#39292D] p-2 gap-1 justify-between items-center rounded mb-4"
            >
                <div class="flex gap-2 items-center">
                    <img
                        class="w-10 h-10"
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
                                class="text-[#452201] font-bold bg-[#FCCA43] px-3 rounded text-sm"
                            >
                                vip
                                {{ member.vip }}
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
                        {{ formatDate(member.last_login_time) }}
                    </div>
                </div>
                <div
                    class="flex items-center justify-between gap-2 w-[120px]"
                    v-else-if="activeTabProp === 5"
                >
                    <div class="flex-1">
                        <div class="text-white text-sm">階級</div>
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

                    <div
                        class="text-[14px] bg-[#5BC699] text-white text-center py-1 rounded-[70px] cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px] flex-1"
                        @click="opGuildRoleSettingPopup(member)"
                    >
                        調整
                    </div>
                </div>
                <div v-else>
                    <div class="text-[#FCCA43] text-sm">貢獻值</div>
                    <div class="text-white text-sm">100000000</div>
                </div>
            </li>
        </ul>
    </div>
    <GuildRoleSettingPopup
        v-if="selectedMember && GuildRoleSetting"
        v-model="GuildRoleSetting"
        @close="GuildRoleSetting = false"
        :selectedMember="selectedMember"
    />
</template>
