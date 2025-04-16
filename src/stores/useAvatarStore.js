import { defineStore } from 'pinia';
import { uploadAvatar } from '@/api/member';
// 因為id原本是字串,因此使用charCodeAt+abs來變成數字處理
function hashStringToNumber(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash);
}

export const useAvatarStore = defineStore('avatar', {
    state: () => ({
        avatarList: {},
        isFetched: false
    }),
    actions: {
        async fetchAvatarList() {
            if (this.isFetched) return;

            try {
                const res = await uploadAvatar();
                this.avatarList = res.data.data;
                this.isFetched = true;
            } catch (err) {
                console.error('取得頭像列表失敗', err);
            }
        },

        // 暫時用seq_id 取得頭像
        getAvatarById(id, avatarId) {
            // console.log('avatarId:', avatarId, 'id:', id);
            if (
                avatarId === 996 ||
                avatarId === 997 ||
                avatarId === 998 ||
                avatarId === 999
            ) {
                // console.log('Returning avatar for special ID:', avatarId);
                return this.avatarList[avatarId] || '';
            }
            const hashedId =
                typeof id === 'string' ? hashStringToNumber(id) : id;
            const key = hashedId % 17 || 17; // 目前有17張 /17取餘數
            // console.log('Returning avatar for key:', key);
            return this.avatarList[key] || '';
        }
    }
});
