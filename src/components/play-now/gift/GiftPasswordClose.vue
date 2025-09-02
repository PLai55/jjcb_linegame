<script setup>
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { modifyPasswordstatus } from '@/api/gift';
import constant from '@/utils/constant';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const emit = defineEmits(['openPopupMidair', 'close']);
const { showReminder } = useReminderPopup();
const password = defineModel('password');

const confirm = async () => {
    if (!password.value) {
        showReminder('請輸入贈禮密碼');
        return;
    }

    try {
        const result = await modifyPasswordstatus({
            password: password.value,
            passwordStatus: constant.GiftStatus.disabled
        });

        const { code } = result.data;
        if (code === constant.ResponseCode.Success) {
            showReminder('贈禮密碼已關閉').then(() => {
                const uStore = useUserInfoStore();
                uStore.officialProfile.giftStatus =
                    constant.GiftStatus.disabled;

                emit('close');
            });
        } else {
            showReminder(
                `${constant.ErrorCodeMessage[error.response.data.code]}`
            );
        }
    } catch (error) {
        console.error(error);
    }
};
</script>
<template>
    <div class="flex flex-col gap-1">
        <div class="my-2 w-2/3 mx-auto">
            <p class="pb-2 text-[#7D523D] font-bold">請輸入贈禮密碼</p>
            <input
                type="password"
                v-model="password"
                placeholder="請輸入贈禮密碼"
            />
        </div>
        <GenericBtn
            class="mt-2"
            :color="'newCoffee'"
            :size="'normal'"
            text="確定"
            :is-platinum-btn="true"
            :btn-fn="confirm"
        />
    </div>
</template>
<style scoped>
.title {
    position: relative;
    &::after {
        content: '';
        position: absolute;
        display: block;
        width: 100%;
        height: 1.5px;
        bottom: 0;
        background-color: #fff;
    }
}

input {
    flex: 1 1 60%;
    background-color: #fff;
    border-radius: 5px;
    padding: 10px 20px;
    margin-top: 10px;
    color: #000;
    width: 100%;
    outline: 1px solid #c59d87;
    text-align: left;
    &::placeholder {
        color: #999999;
    }
}

.element {
    display: flex;
    padding-left: 10px;
    padding-right: 10px;
    align-items: center;
    /* 第一個div靠左 */
    & > div:nth-child(1) {
        flex: 1 1 20%;
        text-align: left;
    }
    /* 第二個div（底下沒有子物件的話）直接做成框 */
    & > div:nth-child(2):not(:has(*)) {
        background-color: #522b33;
        border-radius: 5px;
        padding: 10px 20px;
    }
    /* 第二個div */
    & > div:nth-child(2) {
        flex: 1 1 60%;
    }
}
</style>
