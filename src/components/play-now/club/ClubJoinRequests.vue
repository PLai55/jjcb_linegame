<script setup>
import { reviewAllow, reviewList, reviewReject } from '@/api/club';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { useAvatarStore } from '@/stores/useAvatarStore';
import constant from '@/utils/constant';
import { onMounted, ref } from 'vue';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import userAvatarFrame from '@/assets/images/play-now/user-avatar-frame.png';
import {
    normalBtnSound,
    isSoundsOpen,
    closeSound,
    setSound
} from '@/utils/soundsManager';

const { getAvatar } = useAvatarStore();
const pendingList = ref([]);

const reject = async (pendingId) => {
    setSound(closeSound, isSoundsOpen);
    const payload = {
        pending_id: pendingId,
        reason: ''
    };
    try {
        const resp = await reviewReject(payload);

        const { code } = resp.data;
        if (code === constant.ResponseCode.Success) {
            await getList();
        }
    } catch (error) {
        console.log('error');
    }
};

const agree = async (pendingId) => {
    setSound(normalBtnSound, isSoundsOpen);
    const payload = {
        pending_id: pendingId
    };
    try {
        const resp = await reviewAllow(payload);

        const { code } = resp.data;
        if (code === constant.ResponseCode.Success) {
            await getList();
        }
    } catch (error) {
        console.log('error');
    }
};

const getList = async () => {
    showLoading();
    try {
        const resp = await reviewList();
        const { data } = resp.data;
        pendingList.value = data.pending_members;
    } catch (error) {
        console.error('Error:', error);
    } finally {
        hideLoading();
    }
};

onMounted(async () => {
    await getList();
});
</script>

<template>
    <div class="max-w-430 px-4 mx-auto min-[400px]:px-6 club-application-list">
        <ul v-if="pendingList.length !== 0" class="py-4">
            <li
                v-for="item in pendingList"
                :key="reviewList.id"
                class="club-info-board flex p-2 gap-1 justify-between items-center rounded mb-4 bg-white"
            >
                <div class="flex gap-2 items-center">
                    <div class="relative">
                        <img
                            class="w-[60px] h-[43px] rounded-full"
                            :src="getAvatar(item.user_seq_id, item.avatar)"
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
                                {{ item.nickname }}
                            </span>
                        </div>
                        <div class="flex gap-2 items-center">
                            <div
                                class="text-[#50320E] font-bold bg-gradient-to-b from-[#FFE991] via-[#FFD135] to-[#FFED95] px-3 rounded text-sm"
                            >
                                <span class="title-shadow-effect">
                                    VIP
                                    {{ item.vip }}
                                </span>
                            </div>
                            <div
                                class="text-white flex items-center gap-1 text-sm whitespace-nowrap"
                            >
                                <span
                                    v-if="item.is_online"
                                    class="w-3 h-3 bg-[#0BE039] rounded-full inline-block"
                                ></span>
                                <span
                                    v-else
                                    class="w-3 h-3 bg-[#BF2A23] rounded-full inline-block"
                                ></span>
                                <span
                                    v-if="item.is_online"
                                    class="text-[#63BF4A]"
                                >
                                    在線
                                </span>
                                <span v-else class="text-[#CA3045]">離線</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-1">
                    <ClubButton
                        type="confirm"
                        text="通過"
                        class="w-fit text-nowrap"
                        @click="agree(item.id)"
                    />
                    <ClubButton
                        type="delete"
                        text="拒絕"
                        class="w-fit text-nowrap"
                        @click="reject(item.id)"
                    />
                </div>
            </li>
        </ul>
        <div v-else class="text-[#3333333] text-center mt-20">無待審核名單</div>
    </div>
</template>
<style scoped>
.title-shadow-effect {
    text-shadow: 0px 2px #fff;
}

.club-application-list {
    overflow: auto;
    max-height: calc(100vh - 100px);
}
</style>
