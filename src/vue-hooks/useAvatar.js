import { ref } from 'vue';
import { useLocalStorage } from '@/vue-hooks/useLocalStorage';
import cat_avatar_01 from '@/assets/images/play-now/cat-avatar-01.png';
import cat_avatar_02 from '@/assets/images/play-now/cat-avatar-02.png';
import cat_avatar_03 from '@/assets/images/play-now/cat-avatar-03.png';
import cat_avatar_04 from '@/assets/images/play-now/cat-avatar-04.png';
import cat_avatar_05 from '@/assets/images/play-now/cat-avatar-05.png';
import cat_avatar_06 from '@/assets/images/play-now/cat-avatar-06.png';
import cat_avatar_07 from '@/assets/images/play-now/cat-avatar-07.png';
import cat_avatar_08 from '@/assets/images/play-now/cat-avatar-08.png';
import cat_avatar_09 from '@/assets/images/play-now/cat-avatar-09.png';
import cat_avatar_10 from '@/assets/images/play-now/cat-avatar-10.png';

export function useAvatar() {
    const { data: avatarKey } = useLocalStorage('avatar', '');
    const avatarName = ref('');
    const fakeNameArr = [
        'avatar_01',
        'avatar_02',
        'avatar_03',
        'avatar_04',
        'avatar_05',
        'avatar_06',
        'avatar_07',
        'avatar_08',
        'avatar_09',
        'avatar_10'
    ];

    const avatarMap = {
        avatar_01: cat_avatar_01,
        avatar_02: cat_avatar_02,
        avatar_03: cat_avatar_03,
        avatar_04: cat_avatar_04,
        avatar_05: cat_avatar_05,
        avatar_06: cat_avatar_06,
        avatar_07: cat_avatar_07,
        avatar_08: cat_avatar_08,
        avatar_09: cat_avatar_09,
        avatar_10: cat_avatar_10
    };

    const randomName =
        fakeNameArr[Math.floor(Math.random() * fakeNameArr.length)];

    if (avatarKey.value) {
        avatarName.value = avatarKey.value;
    } else {
        avatarName.value = randomName;
        avatarKey.value = randomName;
    }

    const avatar = ref(avatarMap[avatarName.value]);

    return {
        avatar
    };
}
