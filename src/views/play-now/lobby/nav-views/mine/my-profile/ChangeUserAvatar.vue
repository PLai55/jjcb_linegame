<script setup>
import { ref } from 'vue';
import { useAvatar } from '@/vue-hooks/useAvatar';
import avatar_img_01 from '@/assets/images/play-now/avatar_01.png';
import avatar_img_02 from '@/assets/images/play-now/avatar_02.png';
import avatar_img_03 from '@/assets/images/play-now/avatar_03.png';
import avatar_img_04 from '@/assets/images/play-now/avatar_04.png';
import avatar_img_05 from '@/assets/images/play-now/avatar_05.png';
import avatar_img_06 from '@/assets/images/play-now/avatar_06.png';
import avatar_img_07 from '@/assets/images/play-now/avatar_07.png';
import avatar_img_08 from '@/assets/images/play-now/avatar_08.png';
import avatar_img_09 from '@/assets/images/play-now/avatar_09.png';
import { useLocalStorage } from '@/vue-hooks/useLocalStorage';

// const { data: avatarKey } = useLocalStorage('avatar', '');
const { avatar, avatarKey, avatarKeyList, avatarMap, updateAvatar } =
    useAvatar();

// const avatarMap = {
//     avatar_01: avatar_img_01,
//     avatar_02: avatar_img_02,
//     avatar_03: avatar_img_03,
//     avatar_04: avatar_img_04,
//     avatar_05: avatar_img_05,
//     avatar_06: avatar_img_06,
//     avatar_07: avatar_img_07,
//     avatar_08: avatar_img_08,
//     avatar_09: avatar_img_09
// };

// const avatars = [
//     'avatar_01',
//     'avatar_02',
//     'avatar_03',
//     'avatar_04',
//     'avatar_05',
//     'avatar_06',
//     'avatar_07',
//     'avatar_08',
//     'avatar_09'
// ];

const getCurrentAvatarName = () => {
    return avatarKey.value || '';
};

const handleAvatarClick = (avatarName) => {
    avatarKey.value = avatarName;
    avatar.value = avatarMap[avatarName];
};

// const handlePopupClose = () => {
//     if (nickname.value !== initialNickname) {
//         window.location.reload();
//     }
// };
</script>
<template>
    <div class="avatar-grid">
        <div
            v-for="avatarName in avatarKeyList"
            :key="avatarName"
            class="avatar-item"
            :class="{ selected: getCurrentAvatarName() === avatarName }"
            @click="handleAvatarClick(avatarName)"
        >
            <img
                :src="avatarMap[avatarName]"
                :alt="avatarName"
                class="w-full h-full object-cover"
            />
        </div>
    </div>
</template>
<style scoped>
.content {
    border: solid 1px transparent;
    padding: 20px;
}

.avatar-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    justify-content: center;
}

.avatar-item {
    width: calc((100% - 50px) / 3);
    aspect-ratio: 1;
    border-radius: 50%;
    overflow: hidden;
    position: relative;
    cursor: pointer;
}

/* 添加選中狀態的光暈效果 */
.avatar-item.selected {
    border-radius: 50%;
    box-shadow:
        0 0 0 4px rgb(255, 255, 255),
        /* 內層光暈 */ 0 0 20px 8px rgba(255, 255, 255); /* 外層擴散光暈 */
}

.avatar-item.selected img {
    transform: scale(1.05); /* 選中時圖片稍微放大 */
    transition: transform 0.3s ease;
}

/* 添加過渡效果 */
.avatar-item {
    transition: all 0.3s ease;
}

.avatar-item img {
    transition: transform 0.3s ease;
}
</style>
