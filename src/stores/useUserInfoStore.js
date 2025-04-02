import { information, nowCoin } from '@/api/member';
import { getUserDevice } from '@/utils/common';
import constant from '@/utils/constant';
import { defineStore } from 'pinia';
import { computed, reactive, ref } from 'vue';

export const useUserInfoStore = defineStore('userInfo', () => {
    const deviceType = ref(getUserDevice());
    const userId = ref(sessionStorage.getItem('user_id') || '');
    const officialProfile = reactive({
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
        giftStatus: null,
        modifyCount: 0,
        avatar: '',
        bindInviteCode: '',
        unReadMailCount: 0,
        isFortuneGold: null,
        isExpiredGift: null,
        isReceviedGift: null,
        isFirstCharge: null,
        passportId: 0
    });
    const lineProfile = reactive({
        userId: '',
        displayName: '',
        pictureUrl: '',
        statusMessage: ''
    });
    const dialog = reactive({
        register: false
    });
    const isLoggin = ref(false);
    const isDuplicateLogin = ref(false);

    const newNotify = reactive({
        mail: false
    });

    const hasNewMail = computed(() => officialProfile.unReadMailCount > 0);

    const hasNewGfit = computed(
        () => officialProfile.isReceviedGift || officialProfile.isExpiredGift
    );

    const isFirstCharge = computed(() => officialProfile.isFirstCharge);

    function setOfficialProfile(newProfile) {
        officialProfile.amountFree = newProfile.amount_free || 0;
        officialProfile.amountPay = newProfile.amount_pay || 0;
        officialProfile.inviteCode = newProfile.invite_code || '';
        officialProfile.isTransWallet = newProfile.is_trans_wallet || false;
        officialProfile.loginType = newProfile.login_type || null;
        officialProfile.nickName = newProfile.nickname || '';
        officialProfile.platform_code = newProfile.platform_code || '';
        officialProfile.seqUserId = newProfile.seq_user_id || null;
        officialProfile.token = newProfile.token || '';
        officialProfile.userId = newProfile.user_id || '';
        officialProfile.userName = newProfile.user_name || '';
        officialProfile.vip = newProfile.vip ?? null;
        officialProfile.phone = newProfile.phone || '';
        officialProfile.isFortuneGold = newProfile.is_fortune_gold ?? null;
        officialProfile.isNewRegister = newProfile.is_new_register ?? null;
        officialProfile.giftStatus = newProfile.gift_password_status || null;
        officialProfile.isExpiredGift = newProfile.is_expired_gift ?? null;
        officialProfile.isReceviedGift = newProfile.is_recevied_gift ?? null;
        officialProfile.modifyCount = newProfile.modify_count ?? 0;
        officialProfile.avatar = newProfile.avatar || '';
        officialProfile.bindInviteCode = newProfile.bind_invite_code || '';
        officialProfile.unReadMailCount = newProfile.unread_mail_count || 0;
        officialProfile.passportId = newProfile.passport_id || 0;
    }

    function setLineProfile(newProfile) {
        lineProfile.userId = newProfile.userId || '';
        lineProfile.displayName = newProfile.displayName || '';
        lineProfile.pictureUrl = newProfile.pictureUrl || '';
    }

    function clearUserId() {
        userId.value = '';
        sessionStorage.removeItem('user_id');
    }

    function userLogout() {
        officialProfile.amountFree = 0;
        officialProfile.amountPay = 0;
        officialProfile.inviteCode = '';
        officialProfile.isTransWallet = false;
        officialProfile.loginType = null;
        officialProfile.nickName = '';
        officialProfile.platform_code = '';
        officialProfile.seqUserId = null;
        officialProfile.token = '';
        officialProfile.userId = '';
        officialProfile.userName = '';
        officialProfile.vip = null;
        isLoggin.value = false;

        sessionStorage.removeItem('token');
    }

    async function updateUserInformation() {
        try {
            const result = await information();
            const { data } = result.data;
            if (data) {
                setOfficialProfile(data);
                if (data.line_user_profile) {
                    setLineProfile(data.line_user_profile);
                }
            }
        } catch (err) {
            console.error(err);
        }
    }

    async function updateCoin() {
        try {
            const result = await nowCoin();
            const { code } = result.data;
            if (code === constant.ResponseCode.Success) {
                const { data } = result.data;
                officialProfile.amountFree = data.amount_free;
                officialProfile.amountPay = data.amount_pay;
            }
        } catch (err) {
            console.error(err);
        }
    }

    function getVIPLevel() {
        return officialProfile.vip;
    }

    // websocket 通知
    function getNewNotify(type) {
        newNotify[type] = true;
    }

    function updateUnReadMailCount(count) {
        if (officialProfile.unReadMailCount - count < 0) {
            officialProfile.unReadMailCount = 0;
            return;
        }

        officialProfile.unReadMailCount =
            officialProfile.unReadMailCount - count;
    }

    return {
        deviceType,
        userId,
        officialProfile,
        lineProfile,
        dialog,
        isLoggin,
        isDuplicateLogin,
        hasNewGfit,
        hasNewMail,
        newNotify,
        isFirstCharge,
        setOfficialProfile,
        setLineProfile,
        clearUserId,
        userLogout,
        updateUserInformation,
        updateCoin,
        getVIPLevel,
        getNewNotify,
        updateUnReadMailCount
    };
});
