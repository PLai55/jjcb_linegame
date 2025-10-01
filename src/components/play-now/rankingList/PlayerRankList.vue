<script setup>
import { useDynamicPopup } from '@/composables/useDynamicPopup';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useFriendStore } from '@/stores/useFriendStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { formatWithCommas, getVIPImage } from '@/utils/common';
import { storeToRefs } from 'pinia';
import { computed, defineAsyncComponent, inject, markRaw } from 'vue';
import AddFriendPopup from '../popup/AddFriendPopup.vue';
import { isSoundsOpen, normalBtnSound, setSound } from '@/utils/soundsManager';

const icons = import.meta.glob('@/assets/images/play-now/icon_top*.webp', {
    eager: true,
    import: 'default'
});

const props = defineProps({
    rankList: {
        type: Array,
        default: () => []
    },
    myRank: {
        type: Object,
        default: () => {
            return {
                rank: '未上榜',
                score: '-'
            };
        }
    },
    activeTab: {
        type: Number,
        default: 0
    }
});

const emit = defineEmits(['searchUser']);

const popupManager = inject('popupManager');
const { navigateToPage, setReturnable } = popupManager;

const { showReminder } = useReminderPopup();
const { openPopup } = useDynamicPopup();
const { getAvatar } = useAvatarStore();
const { isAlreadyFriend } = useFriendStore();
const { officialProfile } = storeToRefs(useUserInfoStore());
const chatStore = useChatServiceStore();

const rankingItem = computed(() => {
    const rankItem = ['累計贏分', '單筆最大贏分', '寶幣餘額'];
    return rankItem[props.activeTab];
});

const topList = computed(() => {
    if (props.rankList.length === 0) return [];

    const list = props.rankList.slice(0, 3).map((player) => {
        const fileName = `icon_top${player.rank}.webp`;
        return {
            ...player,
            rankImg: icons[`/src/assets/images/play-now/${fileName}`]
        };
    });

    return list;
});

const otherList = computed(() => {
    if (props.rankList.length === 0) return [];

    return props.rankList.slice(3);
});

async function handleClick(player) {
    setSound(normalBtnSound, isSoundsOpen);
    if (player.name === officialProfile.value.nickName) {
        return;
    }

    if (officialProfile.value.vip < 2) {
        showReminder('VIP等級不足');
        return;
    }

    // 是好友就開啟聊天室，不是好友就開啟加好友視窗
    if (isAlreadyFriend(player.userId)) {
        try {
            await chatStore.invitePrivateChat(player.userId);
            const parseUserDataToChat = {
                sender_id: player.userId,
                sender_seq_id: player.seqId,
                sender_name: player.name,
                sender_avatar: getAvatar(player.seqId)
            };

            navigateToPage({
                content: markRaw(
                    defineAsyncComponent(
                        () => import('@/components/play-now/chat/Chat.vue')
                    )
                ),
                pageData: {
                    userData: parseUserDataToChat
                }
            });
            setReturnable(true);
        } catch (err) {
            showReminder(err);
        }
    } else {
        openPopup(AddFriendPopup, {
            searchUserName: player.name
        });
    }
}
</script>

<template>
    <div
        class="play-now-ranking-header flex justify-between items-center py-2 text-[#333333] border-y-2 font-bold"
    >
        <div>目前排名：{{ topList.length === 0 ? '未上榜' : myRank.rank }}</div>
        <div>
            {{ rankingItem }}：
            <span
                :class="[
                    typeof myRank.score === 'number'
                        ? 'text-[#F16327]'
                        : 'text-[#333333]'
                ]"
            >
                {{
                    typeof myRank.score === 'number'
                        ? formatWithCommas(myRank.score)
                        : '-'
                }}
            </span>
        </div>
    </div>
    <div class="h-full">
        <ul
            class="play-now-ranking-content flex flex-col gap-y-2 max-h-80 overflow-y-auto font-bold"
            :class="{
                'max-h-[24rem]': activeTab === 1,
                'max-h-80': activeTab !== 1
            }"
        >
            <li
                v-for="player in topList"
                :key="player.rank"
                class="flex items-center gap-x-2 cursor-pointer"
                @click="handleClick(player)"
            >
                <!-- 名次 -->
                <img class="w-10 h-10" :src="player.rankImg" alt="" />
                <!-- 頭像 -->
                <img class="w-10 h-10" :src="getAvatar(player.seqId)" alt="" />
                <!-- 資訊 -->
                <div class="w-full flex flex-row items-center justify-between">
                    <div class="w-full flex items-start flex-col">
                        <span class="text-[#7D523D] text-start">
                            {{ player.name }}
                        </span>
                        <img
                            class="w-12 h-8"
                            :src="getVIPImage(player.vip)"
                            alt=""
                        />
                    </div>

                    <div class="w-full flex justify-between flex-col items-end">
                        <span class="text-[#7D523D]">
                            {{ rankingItem }}
                        </span>
                        <div class="text-right flex-col">
                            <p class="text-[#7D523D]">
                                {{ player.game }}
                            </p>
                            <p class="text-[#F16327]">
                                {{ formatWithCommas(player.score) }}
                            </p>
                        </div>
                    </div>
                </div>
            </li>
            <li
                v-for="player in otherList"
                :key="player.rank"
                class="flex items-center gap-x-2 cursor-pointer"
                @click="handleClick(player)"
            >
                <!-- 名次 -->
                <div
                    class="flex items-center justify-center w-8 h-8 p-4 rounded-full bg-[#D7BAAA] text-[#592E1C] mx-1"
                >
                    <span class="font-bold">{{ player.rank }}</span>
                </div>
                <!-- 頭像 -->
                <img class="w-10 h-10" :src="getAvatar(player.seqId)" alt="" />
                <!-- 資訊 -->
                <div class="w-full flex flex-row items-center justify-between">
                    <div class="w-full flex items-start flex-col">
                        <span class="text-[#7D523D] text-start">
                            {{ player.name }}
                        </span>
                        <img
                            class="w-12 h-8"
                            :src="getVIPImage(player.vip)"
                            alt=""
                        />
                    </div>

                    <div class="w-full flex justify-between flex-col items-end">
                        <span class="text-[#7D523D]">
                            {{ rankingItem }}
                        </span>
                        <div class="text-right flex-col">
                            <p class="text-[#7D523D]">
                                {{ player.game }}
                            </p>
                            <p class="text-[#F16327]">
                                {{ formatWithCommas(player.score) }}
                            </p>
                        </div>
                    </div>
                </div>
            </li>
        </ul>
    </div>
</template>
