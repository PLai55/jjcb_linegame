<script setup>
import { ref, watch, onMounted } from 'vue';
import InputSideLabel from '@/components/data-entry/InputSideLabel';
import InputUploadImg from '@/components/data-entry/InputUploadImg';
import { uploadIDCardFront } from '@/api/member/kyc/uploadIDCard';
import { uploadIDCardBack } from '@/api/member/kyc/uploadIDCard';
import { verifyPhone } from '@/api/member/kyc/verifyPhone';
import { myKycStatus } from '@/api/member/kyc/myKycStatus';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import { useAuthStore } from '@/stores/useAuthStore';
import { Camera, DiamondPercent, ShieldCheck, Ban } from 'lucide-vue-next';

const authStore = useAuthStore();
const realName = ref('');
const ID = ref('');
const phoneNumber = ref('');
const IDCardFrontUrl = ref('');
const IDCardBackUrl = ref('');

// 0:未提交過驗證 (目前 myKycStatus API 會回應 status: alert, statusCode: -1, msg:'未申請過手機綁定')
// 1:已驗證 2:未驗證(人工審核中，後台還沒按通過) 3:驗證失敗
const myKycIsVerified = ref(0);

watch(realName, (newValue) => {
    console.log('realName:', newValue);
});

watch(ID, (newValue) => {
    console.log('ID:', newValue);
});

watch(phoneNumber, (newValue) => {
    console.log('phoneNumber:', newValue);
});

watch(IDCardFrontUrl, (newValue) => {
    console.log('IDCardFrontUrl:', newValue);
});

watch(IDCardBackUrl, (newValue) => {
    console.log('IDCardBackUrl:', newValue);
});

const uploadIDFront = async (file) => {
    console.log('上傳身分證正面:', file);

    try {
        const token = authStore.token;
        const response = await uploadIDCardFront(file, token);

        if (response.status === 'ok') {
            console.log('uploadIDCardFront API Response:', response);

            IDCardFrontUrl.value = response.data.url;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);

        if (error.response.status === 413) {
            console.log('檔案過大');
            alert('檔案過大，請重新上傳（檔案必須小於 50MB)');
        }
    }
};

const uploadIDBack = async (file) => {
    console.log('上傳身分證背面:', file.name);

    try {
        const token = authStore.token;
        const response = await uploadIDCardBack(file, token);

        if (response.status === 'ok') {
            console.log('uploadIDCardBack API Response:', response);

            IDCardBackUrl.value = response.data.url;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);

        if (error.response.status === 413) {
            console.log('檔案過大');
            alert('檔案過大，請重新上傳（檔案必須小於 50MB)');
        }
    }
};

const getMyKycStatus = async () => {
    try {
        const token = authStore.token;
        const response = await myKycStatus(token);

        if (response.status === 'ok') {
            console.log('myKycStatus API Response:', response);

            myKycIsVerified.value = response.data.verified;
            console.log(myKycIsVerified.value);
        }

        if (response.status === 'alert' && response.statusCode === -1) {
            console.log('未提交過驗證');
            myKycIsVerified.value = 0;
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

const kycVerifySubmit = async () => {
    console.log('提交實名驗證');

    try {
        const fetchData = {
            phone: phoneNumber.value,
            idCardFrontUrl: IDCardFrontUrl.value,
            idCardBackUrl: IDCardBackUrl.value,
            ID: ID.value,
            token: authStore.token
        };

        console.log('fetchData: ', fetchData);
        const response = await verifyPhone(fetchData);

        if (response.status === 'ok') {
            console.log('verifyPhone API Response:', response);
            getMyKycStatus();
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

onMounted(() => {
    getMyKycStatus();
});
</script>

<template>
    <div class="w-full h-auto">
        <!-- 尚未 KYC 驗證，可上傳資料 -->
        <div v-if="myKycIsVerified === 0">
            <div>
                <InputSideLabel
                    type="text"
                    label="真實姓名"
                    v-model="realName"
                />
            </div>
            <div class="mt-[6px]">
                <InputSideLabel type="text" label="身分證號" v-model="ID" />
            </div>
            <div class="mt-[6px]">
                <InputSideLabel
                    type="number"
                    label="手機號碼"
                    v-model="phoneNumber"
                />
            </div>
            <div class="mt-[6px]">
                <InputUploadImg
                    label="照片上傳"
                    @fileSelected="uploadIDFront"
                    :icon="Camera"
                    buttonTitle="正面"
                />

                <InputUploadImg
                    label=""
                    @fileSelected="uploadIDBack"
                    class="relative mt-[-88px] ml-[138px]"
                    :icon="Camera"
                    buttonTitle="背面"
                />
            </div>

            <GenericBtn
                :size="`medium`"
                :text="`提交信息`"
                :color="`yellow`"
                :btnFn="kycVerifySubmit"
                class="mb-[28px] mt-[46px]"
            />
        </div>

        <!-- 審核通過 -->
        <div
            v-if="myKycIsVerified === 1"
            class="flex justify-center items-center flex-col mt-[48px]"
        >
            <ShieldCheck width="64" height="64" />
            <h5 class="mt-[24px]">審核通過</h5>
        </div>

        <!-- 人工審核中 -->
        <div
            v-if="myKycIsVerified === 2"
            class="flex justify-center items-center flex-col mt-[48px]"
        >
            <DiamondPercent width="64" height="64" />
            <h5 class="mt-[24px]">資料審核中</h5>
        </div>

        <!-- 驗證失敗 -->
        <div
            v-if="myKycIsVerified === 3"
            class="flex justify-center items-center flex-col mt-[48px]"
        >
            <Ban width="64" height="64" />
            <h5 class="mt-[24px]">實名驗證失敗</h5>

            <!-- 目前已經提交驗證過的，不能再次驗證 -->
            <!-- <GenericBtn
                :size="`medium`"
                :text="`重新提交驗證`"
                :color="`yellow`"
                :btnFn="kycReVerify"
                class="mb-[28px] mt-[46px]"
            /> -->
        </div>
    </div>
</template>
