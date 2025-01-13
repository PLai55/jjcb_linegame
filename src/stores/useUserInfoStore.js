import { getUserDevice } from '@/utils/common';
import { defineStore } from 'pinia';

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
            vip: null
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
        isLoggin: false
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
            this.officialProfile.vip = newProfile.vip || null;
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
        setLoginStatus(status) {
            this.isLoggin = status;
        }
    },
    getters: {
        hasUserId: (state) => !!state.userId
    }
});
