<script setup>
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useClubStore } from '@/stores/clubStore';
import { ref, onMounted, computed } from 'vue';
import GuildFundConfirmPopup from '@/components/play-now/popup/GuildFundConfirmPopup.vue';
import { getClubInfo } from '@/api/club';
const GuildFundConfirm = ref(false);
const selectedMember = ref(null);
const opGuildFundConfirmPopup = (member) => {
    GuildFundConfirm.value = true;
    selectedMember.value = member;
};
const clubStore = useClubStore();

const { getAvatar } = useAvatarStore();
const memberList = computed(() => clubStore.memberList);
const clubInfo = ref(null);
onMounted(async () => {
    clubStore.fetchMemberList();
    try {
        const response = await getClubInfo();
        clubInfo.value = response.data.data;
        console.log(response);
    } catch (error) {
        console.error('Error fetching club info:', error);
    }
});
</script>

<template>
    <BasePopup :title="'金庫分配'">
        <template #content>
            <div class="px-4">
                <div
                    class="flex items-center gap-3 bg-white rounded-md p-2 mb-3"
                >
                    <div>
                        <img
                            class="w-[30px]"
                            src="@/assets/images/play-now/goldIcon.webp"
                            alt=""
                        />
                    </div>
                    <div>
                        <div class="text-[#FFC100]">公會金庫</div>
                        <div v-if="clubInfo" class="text-[#000000] font-bold">
                            {{ clubInfo.cahbox }}
                        </div>
                    </div>
                </div>
                <div class="text-center text-white mb-2">
                    請選擇要分配的成員
                </div>
                <div>
                    <ul>
                        <li
                            v-for="member in memberList"
                            :key="member.id"
                            class="flex bg-[#39292D] p-2 gap-1 justify-between items-center rounded mb-4"
                        >
                            <div class="flex gap-2 items-center">
                                <img
                                    class="w-10 h-10"
                                    :src="
                                        getAvatar(
                                            member.user_seq_id,
                                            member.avatar
                                        )
                                    "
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
                                            在線
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div
                                    class="text-white text-sm bg-[#5BC699] text-center px-4 py-2 rounded-[70px] cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px]"
                                    @click="opGuildFundConfirmPopup(member)"
                                >
                                    分配
                                </div>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
            <GuildFundConfirmPopup
                v-if="selectedMember"
                v-model="GuildFundConfirm"
                @close="GuildFundConfirm = false"
                :selected-member="selectedMember"
            />
        </template>
    </BasePopup>
</template>

<style></style>
