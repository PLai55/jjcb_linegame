import { ref } from 'vue';
import { useLocalStorage } from '@/vue-hooks/useLocalStorage';

export function useNickname() {
    const { data: nicknameKey } = useLocalStorage('nickname', '');
    const nickname = ref('');
    const fakeNameArr = [
        '金叔盈瑤',
        '金雲耀宇',
        '金曜之晶',
        '富貝嘉瑤',
        '鉑金如意',
        '富錦昌盛',
        '富銘俊杰',
        '瑾金宏宇',
        '錦富傑庭',
        '銘華金瑞'
    ];

    if (nicknameKey.value) {
        nickname.value = nicknameKey.value;
    } else {
        nickname.value =
            fakeNameArr[Math.floor(Math.random() * fakeNameArr.length)];
        nicknameKey.value = nickname.value;
    }

    return {
        nickname
    };
}
