<script setup>
import { search } from '@/api/member';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { ref, watch } from 'vue';
import constant from '@/utils/constant';
import { useFriendStore } from '@/stores/useFriendStore';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { isSoundsOpen, normalBtnSound, setSound } from '@/utils/soundsManager';

const props = defineProps({
    searchUserName: String
});

const {
    isAlreadyFriend,
    isWaitConfirmFriend,
    isWaitToBeConfirmFriend,
    addFriend
} = useFriendStore();

const { showReminder } = useReminderPopup();

const isOpen = defineModel();
const searchExecuted = ref(false);
const searchName = ref('');
const errorMsg = ref('');
const searchList = ref([]);

async function searchUser() {
    setSound(normalBtnSound, isSoundsOpen);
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
            <div class="pb-4 mt-2">
                <div class="flex flex-col items-center gap-y-4 mb-8">
                    <div class="flex flex-col items-center">
                        <input
                            type="text"
                            class="text-center px-4 py-2 text-[#333333] rounded-[8px] border-[#8C533A] focus:outline-[#F16327] border-[1px]"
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
                        :color="'yellow'"
                        text="搜尋"
                        :btn-fn="searchUser"
                        :is-border-exist="true"
                        :is-platinum-Btn="true"
                    />
                </div>
                <div
                    v-if="searchList.length"
                    class="flex flex-col gap-y-2 w-3/4 mx-auto"
                >
                    <div v-for="u in searchList" :key="u.user_seq_id" class="">
                        <div class="flex justify-between items-center">
                            <span class="font-bold text-[#333333]">
                                {{ u.nickname }}
                            </span>
                            <span
                                v-if="isAlreadyFriend(u.user_id)"
                                class="text-[#999999] text-sm mr-8"
                            >
                                已是好友
                            </span>

                            <span
                                v-else-if="u.isSelf"
                                class="text-[#333333] text-sm mr-8"
                            >
                                自己
                            </span>
                            <span
                                v-else-if="isWaitToBeConfirmFriend(u.user_id)"
                                class="text-[#333333] text-sm mr-4"
                            >
                                等待對方確認
                            </span>
                            <span
                                v-else-if="isWaitConfirmFriend(u.user_id)"
                                class="text-[#333333] text-sm mr-3"
                            >
                                對方已發送邀請
                            </span>
                            <GenericBtn
                                v-else
                                size="small"
                                color="newLightGreen"
                                text="加入好友"
                                :is-border-exist="true"
                                @click="addFriend(u)"
                                :btn-fn="
                                    () => {
                                        setSound(normalBtnSound, isSoundsOpen);
                                    }
                                "
                            />
                        </div>
                    </div>
                </div>
                <div
                    v-if="searchExecuted && !searchList.length"
                    class="flex justify-center text-red-500"
                >
                    找不到玩家
                </div>
            </div>
        </template>
    </BasePopup>
</template>
