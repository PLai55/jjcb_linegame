import avatar_img_01 from '@/assets/images/play-now/avatar_01.webp';
import avatar_img_02 from '@/assets/images/play-now/avatar_02.webp';
import avatar_img_03 from '@/assets/images/play-now/avatar_03.webp';
import avatar_img_04 from '@/assets/images/play-now/avatar_04.webp';
import avatar_img_05 from '@/assets/images/play-now/avatar_05.webp';
import avatar_img_06 from '@/assets/images/play-now/avatar_06.webp';
import avatar_img_07 from '@/assets/images/play-now/avatar_07.webp';
import avatar_img_08 from '@/assets/images/play-now/avatar_08.webp';
import avatar_img_09 from '@/assets/images/play-now/avatar_09.webp';
import avatar_img_10 from '@/assets/images/play-now/avatar_10.webp';
import avatar_img_11 from '@/assets/images/play-now/avatar_11.webp';
import avatar_img_12 from '@/assets/images/play-now/avatar_12.webp';
import avatar_img_13 from '@/assets/images/play-now/avatar_13.webp';
import avatar_img_14 from '@/assets/images/play-now/avatar_14.webp';
import avatar_img_15 from '@/assets/images/play-now/avatar_15.webp';
import avatar_img_16 from '@/assets/images/play-now/avatar_16.webp';
import avatar_img_17 from '@/assets/images/play-now/avatar_17.webp';
import avatar_img_996 from '@/assets/images/play-now/avatar_996.webp';
import avatar_img_997 from '@/assets/images/play-now/avatar_997.webp';
import avatar_img_998 from '@/assets/images/play-now/avatar_998.jpg';
import avatar_img_999 from '@/assets/images/play-now/avatar_999.jpg';

import avatar_default from '@/assets/images/play-now/avatar-default.webp';

export function useAvatar() {
    const avatarMap = {
        1: avatar_img_01,
        2: avatar_img_02,
        3: avatar_img_03,
        4: avatar_img_04,
        5: avatar_img_05,
        6: avatar_img_06,
        7: avatar_img_07,
        8: avatar_img_08,
        9: avatar_img_09,
        10: avatar_img_10,
        11: avatar_img_11,
        12: avatar_img_12,
        13: avatar_img_13,
        14: avatar_img_14,
        15: avatar_img_15,
        16: avatar_img_16,
        17: avatar_img_17,
        /** 直播主頭像 */
        996: avatar_img_996, // 金秐希
        997: avatar_img_997, // 蘇櫻花
        /** 幣商頭像 */
        998: avatar_img_998,
        999: avatar_img_999
    };

    // 暫時用seq_id 取得頭像
    const getAvatar = (id, avatarId) => {
        if (
            avatarId === 996 ||
            avatarId === 997 ||
            avatarId === 998 ||
            avatarId === 999
        ) {
            return avatarMap[avatarId];
        }

        const key = id % 17 || 17; // 目前有17張 /17取餘數

        return avatarMap[key] || avatar_default;
    };

    return {
        getAvatar
    };
}
