<script setup>
import { ref, watch } from 'vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { addFriend } from '@/api/member/chat/addFriend';
import { findNickname } from '@/api/member/chat/findNickname';
import { useAuthStore } from '@/stores/useAuthStore';
import { useAvatar } from '@/vue-hooks/useAvatar';

const { avatar, defaultAvatar } = useAvatar();
const authStore = useAuthStore();
const token = authStore.token;

const emit = defineEmits(['openPopupMidair', 'friendAdded']);

const entryCode = defineModel('entryCode');
const showAddFriendBtn = ref(false);

const someoneId = ref(null);
const someoneNickname = ref('');
const someoneViplevel = ref(0);
const someoneActivityValue = ref(0);
const hasSearched = ref(false);

const isFriend = ref(false);
const someoneInfoShow = ref(false);

const submit = async () => {
    try {
        console.log('avatar', avatar);
        const response = await addFriend(
            avatar.value,
            someoneId.value,
            someoneNickname.value,
            token
        );

        console.log('addFriend API Response: ', response);

        if (response.status === 'ok') {
            console.log('已加好友');
            isFriend.value = true;

            emit('friendAdded', {
                userId: someoneId.value,
                name: someoneNickname.value,
                viplevel: someoneViplevel.value,
                activityValue: someoneActivityValue.value
            });
        }
    } catch (error) {
        console.error('Fetching API error: ', error);
    }
};

const search = async () => {
    hasSearched.value = true;

    // 每次搜尋前清空資料
    someoneId.value = null;
    someoneNickname.value = '';
    someoneViplevel.value = 0;
    someoneActivityValue.value = 0;
    showAddFriendBtn.value = false;

    // console.log('submit', entryCode.value);
    try {
        const nickname = entryCode.value;
        const response = await findNickname(nickname, token);
        console.log('findNickname API Response: ', response);

        if (response.status === 'ok') {
            // 顯示此用戶的資訊
            // 顯示加好友按鈕
            if (response.data && response.data.id) {
                // 有找到用戶
                someoneId.value = response.data.id;
                someoneNickname.value = response.data.name;
                someoneViplevel.value = response.data.viplevel;
                someoneActivityValue.value = response.data.activityValue;
                showAddFriendBtn.value = true;

                someoneInfoShow.value = true;
            }
        }
        // console.log('addFriendResponse', addFriendResponse);
    } catch (error) {
        console.error('Fetching API error: ', error);
    }
};

watch(entryCode, (newValue) => {
    if (!newValue || newValue.trim() === '') {
        hasSearched.value = false;
        someoneInfoShow.value = false;
    }
});
</script>
<template>
    <div class="flex flex-col items-center gap-8 mt-5 mb-5 px-4">
        <div class="flex flex-row items-start gap-1">
            <input
                type="text"
                placeholder="請輸入暱稱搜尋"
                v-model="entryCode"
            />
            <GenericBtn
                text="確定"
                :btn-fn="search"
                color="green"
                size="small"
            />
        </div>
        <!-- 無此暱稱會員 -->
        <p
            v-if="hasSearched && !someoneId"
            class="flex flex-row item-start text-sm text-[#ffdb66] truncate mt-2"
        >
            無此暱稱會員
        </p>
        <!-- 用戶資訊 -->
        <div
            v-if="someoneId && someoneInfoShow"
            class="flex items-center w-full bg-[#d5c1e4] px-8 py-4 rounded-[4px]"
        >
            <img
                :src="defaultAvatar"
                alt="avatar"
                class="w-12 h-12 rounded-full mr-3"
            />
            <div class="flex-1">
                <div class="flex flex-row items-start gap-2">
                    <span
                        class="user-level h-[18px] text-[#452201] text-[12px] font-extrabold pt-0 px-[8px] rounded-[4px]"
                    >
                        VIP {{ someoneViplevel }}
                    </span>
                    <span class="text-sm text-[#5c4264]">
                        貢獻度 {{ someoneActivityValue }}
                    </span>
                </div>
                <p
                    class="flex flex-row item-start text-sm text-[#5c4264] truncate mt-2"
                >
                    {{ someoneNickname }}
                </p>
            </div>
        </div>
        <!-- 加好友 -->
        <GenericBtn
            v-if="showAddFriendBtn && !isFriend"
            text="加好友"
            :btn-fn="submit"
            color="green"
            size="small"
        />
        <p
            v-if="hasSearched && someoneId && isFriend"
            class="flex flex-row item-start text-sm text-white truncate mt-2"
        >
            已加好友
        </p>
    </div>
</template>

<style scoped>
input {
    height: 40px;
    padding: 0 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
    box-sizing: border-box;
    background-color: #d5c1e4;
    text-align: center;
    color: #877191;
    &::placeholder {
        text-align: center;
        color: #877191;
    }
}

.user-level {
    background-image: linear-gradient(to bottom, #fbc323, #fde397);
    text-shadow: 1px 1px 0 #fff8e4;
}
</style>
