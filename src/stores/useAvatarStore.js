import { uploadAvatar } from '@/api/member';
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAvatarStore = defineStore('avatar', () => {
    const avatarList = ref({});

    const fetchAvatarList = async () => {
        try {
            const res = await uploadAvatar();

            const { data } = res.data;
            avatarList.value = data;
        } catch (err) {
            console.error('取得頭像列表失敗', err);
        }
    };
    /**
     * 暫時用seq_id 取得頭像
     * 1~17 預設頭像 照id給一張
     * 直播主
     * 996 金秐希
     * 997 蘇櫻花
     * -----------
     * 998, 999 幣商
     * @param {number} id  user seq_id
     * @param {number} avatarId  頭像id
     * @returns {string}  頭像url
     */
    const getAvatar = (id, avatarId) => {
        // 大於20有專用頭像
        if (avatarId > 20) {
            return avatarList.value[avatarId] || avatarList.value[0];
        }

        const key = id % 17 || 17; // 目前有17張 /17取餘數
        return avatarList.value[key] || avatarList.value[0];
    };
    return {
        fetchAvatarList,
        getAvatar
    };
});
