<script setup>
import { search } from '@/api/member';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { ref, watch } from 'vue';
import { showReminder } from './popupService';
import { useChatUtils } from '@/composables/useChatUtils';
import { add } from '@/api/friend';
import constant from '@/utils/constant';

const props = defineProps({
    searchUserName: String
});

const {
    getFriendList,
    isAlreadyFriend,
    isWaitConfirmFriend,
    isWaitToBeConfirmFriend
} = useChatUtils();

const isOpen = defineModel();
const searchExecuted = ref(false);
const searchName = ref('');
const errorMsg = ref('');
const searchList = ref([]);

async function searchUser() {
    if (!searchName.value) {
        errorMsg.value = '請輸入暱稱';
        return;
    }
    try {
        showLoading();
        errorMsg.value = '';
        const result = await search({
            nickname: searchName.value
        });

        const { code, data } = result.data;
        if (code !== constant.ResponseCode.Success) {
            showReminder('搜尋失敗');
            return;
        }

        if (data.length) {
            const { officialProfile } = useUserInfoStore();
            const list = data.map((d) => {
                return {
                    ...d,
                    isSelf: officialProfile.userId === d.user_id
                };
            });
            searchList.value = list;
        }

        searchExecuted.value = true;
    } catch (err) {
        showReminder('搜尋失敗');
    } finally {
        searchName.value = '';
        hideLoading();
    }
}

async function addFriend(traget) {
    try {
        showLoading();
        const result = await add({
            target_nickname: traget.nickname,
            target_user_id: traget.user_id
        });

        const { code } = result.data;
        if (code !== constant.ResponseCode.Success) {
            showReminder('加入失敗');
            return;
        }
        showReminder('加入成功');
        await getFriendList();
    } catch (error) {
        console.error('加入好友失敗:', error);
    } finally {
        hideLoading();
    }
}

watch(
    () => isOpen.value,
    (newValue) => {
        if (newValue && props.searchUserName) {
            searchName.value = props.searchUserName;
            searchUser();
        }
    }
);
</script>
<template>
    <BasePopup :title="'新增好友'" v-model="isOpen" @close="isOpen = false">
        <template #content>
            <div class="py-4">
                <div class="flex flex-col items-center gap-y-4 mb-8">
                    <div class="flex flex-col items-center">
                        <input
                            type="text"
                            class="text-center px-4 py-2 rounded-md text-[#877191] bg-[#d5c1e4]"
                            placeholder="請輸入暱稱搜尋"
                            v-model.trim="searchName"
                        />
                        <span
                            v-if="errorMsg"
                            class="text-red-500 font-bold text-sm"
                        >
                            {{ errorMsg }}
                        </span>
                    </div>
                    <GenericBtn
                        size="small"
                        color="green"
                        text="搜尋"
                        :btn-fn="searchUser"
                    />
                </div>
                <div
                    v-if="searchList.length"
                    class="flex flex-col gap-y-2 w-3/4 mx-auto"
                >
                    <div v-for="u in searchList" :key="u.user_seq_id" class="">
                        <div class="flex justify-between items-center">
                            <span class="font-bold text-white">
                                {{ u.nickname }}
                            </span>
                            <span
                                v-if="isAlreadyFriend(u.user_id)"
                                class="text-white text-sm"
                            >
                                已是好友
                            </span>

                            <span
                                v-else-if="u.isSelf"
                                class="text-white text-sm"
                            >
                                自己
                            </span>
                            <span
                                v-else-if="isWaitToBeConfirmFriend(u.user_id)"
                                class="text-white text-sm"
                            >
                                等待對方確認
                            </span>
                            <span
                                v-else-if="isWaitConfirmFriend(u.user_id)"
                                class="text-white text-sm"
                            >
                                對方已發送邀請
                            </span>
                            <GenericBtn
                                v-else
                                size="small"
                                color="green"
                                text="加入好友"
                                @click="addFriend(u)"
                                :btn-fn="() => {}"
                            />
                        </div>
                    </div>
                </div>
                <div
                    v-if="searchExecuted && !searchList.length"
                    class="flex justify-center text-white"
                >
                    找不到玩家
                </div>
            </div>
        </template>
    </BasePopup>
</template>
