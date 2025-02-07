import { getUserDevice } from '@/utils/common';
import { information, nowCoin } from '@/api/v1/member/member';
import { defineStore } from 'pinia';
import constant from '@/utils/constant';

export const useUserInfoStore = defineStore('userInfo', {
    state: () => ({
        deviceType: getUserDevice(),
        userId: sessionStorage.getItem('user_id') || '',
        officialProfile: {
            amountFree: 0,
            amountPay: 0,
            inviteCode: '',
            isTransWallet: false,
            loginType: null,
            nickName: '',
            platform_code: '',
            seqUserId: null,
            token: '',
            userId: '',
            userName: '',
            vip: null,
            phone: '',
            isFortuneGold: null,
            giftStatus: null,
            isExpiredGift: null,
            isReceviedGift: null
        },
        lineProfile: {
            userId: '',
            displayName: '',
            pictureUrl: '',
            statusMessage: ''
        },
        dialog: {
            register: false
        },
        isLoggin: false,
        isDuplicateLogin: false
    }),
    actions: {
        setUserId(newUserId) {
            this.userId = newUserId;
            sessionStorage.setItem('user_id', newUserId);
        },
        setOfficialProfile(newProfile) {
            this.officialProfile.amountFree = newProfile.amount_free || 0;
            this.officialProfile.amountPay = newProfile.amount_pay || 0;
            this.officialProfile.inviteCode = newProfile.invite_code || '';
            this.officialProfile.isTransWallet =
                newProfile.is_trans_wallet || false;
            this.officialProfile.loginType = newProfile.login_type || null;
            this.officialProfile.nickName = newProfile.nickname || '';
            this.officialProfile.platform_code = newProfile.platform_code || '';
            this.officialProfile.seqUserId = newProfile.seq_user_id || null;
            this.officialProfile.token = newProfile.token || '';
            this.officialProfile.userId = newProfile.user_id || '';
            this.officialProfile.userName = newProfile.user_name || '';
            this.officialProfile.vip = newProfile.vip ?? null;
            this.officialProfile.phone = newProfile.phone || '';
            this.officialProfile.isFortuneGold =
                newProfile.is_fortune_gold ?? null;
            this.officialProfile.isNewRegister =
                newProfile.is_new_register ?? null;
            this.officialProfile.giftStatus =
                newProfile.gift_password_status || null;
            this.officialProfile.isExpiredGift =
                newProfile.is_expired_gift || null;
            this.officialProfile.isReceviedGift =
                newProfile.is_recevied_gift || null;
        },
        setLineProfile(newProfile) {
            this.lineProfile.userId = newProfile.userId || '';
            this.lineProfile.displayName = newProfile.displayName || '';
            this.lineProfile.pictureUrl = newProfile.pictureUrl || '';
        },
        clearUserId() {
            this.userId = '';
            sessionStorage.removeItem('user_id');
        },
        userLogout() {
            this.officialProfile.amountFree = 0;
            this.officialProfile.amountPay = 0;
            this.officialProfile.inviteCode = '';
            this.officialProfile.isTransWallet = false;
            this.officialProfile.loginType = null;
            this.officialProfile.nickName = '';
            this.officialProfile.platform_code = '';
            this.officialProfile.seqUserId = null;
            this.officialProfile.token = '';
            this.officialProfile.userId = '';
            this.officialProfile.userName = '';
            this.officialProfile.vip = null;
            this.isLoggin = false;

            localStorage.removeItem('token');
        },
        // 取個人資料快取
        async updateUserInformation() {
            try {
                const result = await information();

                const { data } = result.data;
                if (data) {
                    this.setOfficialProfile(data);
                    if (data.line_user_profile) {
                        this.setLineProfile(data.line_user_profile);
                    }
                }
            } catch (err) {
                console.error(err);
            }
        },
        // 更新錢包
        async updateCoin() {
            try {
                const result = await nowCoin();
                const { code } = result.data;

                if (code === constant.ResponseCode.Success) {
                    const { data } = result.data;

                    this.officialProfile.amountFree = data.amount_free;
                    this.officialProfile.amountPay = data.amount_pay;
                }
            } catch (err) {
                console.error(err);
            }
        },
        getVIPLevel() {
            return this.officialProfile.vip;
        },
        hasNewGfit() {
            return (
                this.officialProfile.isReceviedGift ||
                this.officialProfile.isExpiredGift
            );
        }
    },
    getters: {
        hasUserId: (state) => !!state.userId
    }
});
