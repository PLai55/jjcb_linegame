import { ref, computed } from 'vue';
import { useLocalStorage } from '@/vue-hooks/useLocalStorage';
import avatar_img_01 from '@/assets/images/play-now/avatar_01.png';
import avatar_img_02 from '@/assets/images/play-now/avatar_02.png';
import avatar_img_03 from '@/assets/images/play-now/avatar_03.png';
import avatar_img_04 from '@/assets/images/play-now/avatar_04.png';
import avatar_img_05 from '@/assets/images/play-now/avatar_05.png';
import avatar_img_06 from '@/assets/images/play-now/avatar_06.png';
import avatar_img_07 from '@/assets/images/play-now/avatar_07.png';
import avatar_img_08 from '@/assets/images/play-now/avatar_08.png';
import avatar_img_09 from '@/assets/images/play-now/avatar_09.png';
import avatar_img_10 from '@/assets/images/play-now/avatar_10.png';

export function useAvatar() {
    const { data: avatarKey } = useLocalStorage('avatar', '');
    const avatarName = ref('');
    const avatarKeyList = [
        'avatar_01',
        'avatar_02',
        'avatar_03',
        'avatar_04',
        'avatar_05',
        'avatar_06',
        'avatar_07',
        'avatar_08',
        'avatar_09'
    ];

    const avatarMap = {
        avatar_01: avatar_img_01,
        avatar_02: avatar_img_02,
        avatar_03: avatar_img_03,
        avatar_04: avatar_img_04,
        avatar_05: avatar_img_05,
        avatar_06: avatar_img_06,
        avatar_07: avatar_img_07,
        avatar_08: avatar_img_08,
        avatar_09: avatar_img_09
    };

    const randomName =
        avatarKeyList[Math.floor(Math.random() * avatarKeyList.length)];

    if (avatarKey.value) {
        avatarName.value = avatarKey.value;
    } else {
        avatarName.value = randomName;
        avatarKey.value = randomName;
    }

    const avatar = computed(() => {
        return avatarMap[avatarKey.value || avatarName.value];
    });

    const defaultAvatar = ref(avatar_img_10);

    const updateAvatar = (newAvatarName) => {
        if (avatarMap[newAvatarName]) {
            avatarKey.value = newAvatarName;
            avatarName.value = newAvatarName;
        }
    };

    return {
        avatar,
        defaultAvatar,
        avatarKey,
        avatarKeyList,
        avatarMap,
        updateAvatar
    };
}
