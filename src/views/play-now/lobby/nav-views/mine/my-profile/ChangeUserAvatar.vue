<script setup>
import { ref } from 'vue';
import { useAvatar } from '@/vue-hooks/useAvatar';

const { avatar, avatarKey, avatarKeyList, avatarMap, updateAvatar } =
    useAvatar();

const getCurrentAvatarName = () => {
    return avatarKey.value || '';
};

const handleAvatarClick = (avatarName) => {
    updateAvatar(avatarName);
};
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
