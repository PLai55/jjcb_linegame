<script setup>
import { reviewAllow, reviewList, reviewReject } from '@/api/club';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { useAvatarStore } from '@/stores/useAvatarStore';
import constant from '@/utils/constant';
import { onMounted, ref } from 'vue';

const { getAvatar } = useAvatarStore();
const pendingList = ref([]);

const reject = async (pendingId) => {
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
        if (data.pending_members.length !== 0) {
            pendingList.value = data.pending_members;
        }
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
    <div class="max-w-430 px-3">
        <ul v-if="pendingList.length !== 0">
            <li
                v-for="item in pendingList"
                :key="reviewList.id"
                class="flex bg-[#39292D] p-2 gap-1 justify-between items-center rounded mb-4"
            >
                <div class="flex gap-2 items-center">
                    <img
                        class="w-10 h-10"
                        :src="getAvatar(item.user_seq_id, item.avatar)"
                        alt=""
                    />
                    <div class="w-full flex flex-col">
                        <div class="text-left">
                            <span class="text-white text-sm">
                                {{ item.nickname }}
                            </span>
                        </div>
                        <div class="flex gap-2 items-center">
                            <div
                                class="text-[#452201] font-bold bg-[#FCCA43] px-3 rounded text-sm"
                            >
                                VIP
                                {{ item.vip }}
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
                                <span v-if="item.is_online">在線</span>
                                <span v-else>離線</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-3">
                    <div
                        class="text-white text-sm bg-[#5BC699] px-4 py-2 rounded-[70px] cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px] whitespace-nowrap"
                        @click="agree(item.id)"
                    >
                        通過
                    </div>
                    <div
                        class="text-[#FBC232] text-sm bg-[#B03C5E] px-4 py-2 rounded-full w-[50%] font-bold cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-[#F4B83F] after:rounded-[28px] whitespace-nowrap"
                        @click="reject(item.id)"
                    >
                        拒絕
                    </div>
                </div>
            </li>
        </ul>
        <div v-else class="text-white text-center mt-20">無待審核列表</div>
    </div>
</template>
