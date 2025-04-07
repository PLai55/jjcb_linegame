<script setup>
import { useAvatar } from '@/composables/useAvatar';
import { useChatUtils } from '@/composables/useChatUtils';
import { usePoup } from '@/composables/usePopup';
import { useChatServiceStore } from '@/stores/chatServiceStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { formatWithCommas, getVIPImage } from '@/utils/common';
import constant from '@/utils/constant';
import { storeToRefs } from 'pinia';
import {
    computed,
    defineAsyncComponent,
    inject,
    markRaw,
    onMounted
} from 'vue';
import AddFriendPopup from '../popup/AddFriendPopup.vue';
import { showReminder } from '../popup/popupService';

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

const navigateToPage = inject('navigateToPage');
const setReturnable = inject('setReturnable');

const { open } = usePoup();
const { getAvatar } = useAvatar();
const { isAlreadyFriend, getFriendList } = useChatUtils();
const { officialProfile } = storeToRefs(useUserInfoStore());
const chatStore = useChatServiceStore();

const rankingItem = computed(() => {
    switch (props.activeTab) {
        case constant.RankListTab.Winning:
            return '累計贏分';
        case constant.RankListTab.BigWinner:
            return '單筆最大贏分';
        case constant.RankListTab.Rich:
            return '寶幣餘額';
    }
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
        open(AddFriendPopup, {
            searchUserName: player.name
        });
    }
}

onMounted(async () => {
    await getFriendList();
});
</script>

<template>
    <div
        class="flex justify-between items-center py-2 text-white border-y-2 border-y-yellow-100"
    >
        <div>目前排名：{{ myRank.rank }}</div>
        <div>
            {{ rankingItem }}：
            <span
                :class="[
                    typeof myRank.score === 'number'
                        ? 'text-yellow-400 text-shadow-bk'
                        : 'text-white'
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
        <ul class="flex flex-col gap-y-2 max-h-80 overflow-y-auto">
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
                <div class="w-full flex flex-col items-center">
                    <div class="w-full flex justify-between">
                        <span class="text-white text-shadow-bk">
                            {{ player.name }}
                        </span>
                        <span class="text-white text-shadow-bk">
                            {{ rankingItem }}
                        </span>
                    </div>

                    <div class="w-full flex justify-between items-end">
                        <img
                            class="w-14"
                            :src="getVIPImage(player.vip)"
                            alt=""
                        />
                        <p class="text-shadow-bk">
                            <span class="text-white mr-2">
                                {{ player.game }}
                            </span>
                            <span class="text-yellow-400 text-lg">
                                {{ formatWithCommas(player.score) }}
                            </span>
                        </p>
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
                    class="flex items-center justify-center w-8 h-8 p-4 rounded-full bg-white text-black mx-1"
                >
                    <span class="font-bold">{{ player.rank }}</span>
                </div>
                <!-- 頭像 -->
                <img class="w-10 h-10" :src="getAvatar(player.seqId)" alt="" />
                <!-- 資訊 -->
                <div class="w-full flex flex-col items-center">
                    <div class="w-full flex justify-between">
                        <span class="text-white text-shadow-bk">
                            {{ player.name }}
                        </span>
                        <span class="text-white text-shadow-bk">
                            {{ rankingItem }}
                        </span>
                    </div>

                    <div class="w-full flex justify-between items-end">
                        <img
                            class="w-14"
                            :src="getVIPImage(player.vip)"
                            alt=""
                        />
                        <p class="text-shadow-bk">
                            <span class="text-white mr-2">
                                {{ player.game }}
                            </span>
                            <span class="text-yellow-400 text-lg">
                                {{ formatWithCommas(player.score) }}
                            </span>
                        </p>
                    </div>
                </div>
            </li>
        </ul>
    </div>
</template>
