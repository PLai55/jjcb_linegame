<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { defineAsyncComponent } from 'vue';
import { addFriend } from '@/api/member/chat/addFriend';

const emit = defineEmits(['openPopupMidair']);
const entryCode = defineModel('entryCode');

const submit = async () => {
    // console.log('submit', entryCode.value);
    try {
        const response = await addFriend(
            avatar,
            target.senderId,
            target.senderNickname,
            token
        );

        // console.log('addFriendResponse', addFriendResponse);
    } catch (error) {
        console.error('Fetching API error: ', error);
    }
};
</script>
<template>
    <div class="flex flex-col items-center gap-8 mt-5 mb-5">
        <div class="flex flex-row items-start gap-1">
            <input
                type="text"
                placeholder="請輸入暱稱搜尋"
                v-model="entryCode"
            />
            <GenericBtn
                text="確定"
                :btn-fn="submit"
                color="green"
                size="small"
            />
        </div>
        <GenericBtn text="加好友" :btn-fn="submit" color="green" size="small" />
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
</style>
