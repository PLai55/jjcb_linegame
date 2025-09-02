<script setup>
import { useLineLogin } from '@/composables/useLineLogin';
import {
    officialLoginItem,
    officialMenuItems,
    playNowItem
} from '@/router/index.js';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { getVIPImage } from '@/utils/common';
import { AlignJustify, Mail, X } from 'lucide-vue-next';
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import { openPlayNow } from '@/utils/common';

const uStore = useUserInfoStore();
const { handleMobileLogin } = useLineLogin();

const props = defineProps(['modelValue']);
const emit = defineEmits(['update:modelValue']);

const isMenuOpen = ref(props.modelValue);
const scrollY = ref(0); // 儲存滾動位置

const openMenu = () => {
    scrollY.value = window.scrollY; // 取得當前滾動位置
    isMenuOpen.value = true;

    document.body.style.overflow = 'hidden'; // 禁止滾動
    document.body.style.position = 'fixed'; // 防止畫面回彈
    document.body.style.width = '100%';
    document.body.style.top = `-${scrollY.value}px`; // 鎖定畫面在當前滾動位置

    emit('update:modelValue', isMenuOpen.value);
};

const closeMenu = () => {
    isMenuOpen.value = false;

    document.body.style.overflow = ''; // 恢復滾動
    document.body.style.position = '';
    document.body.style.width = '';
    document.body.style.top = '';

    // 立即回到原本滾動位置，無動畫
    requestAnimationFrame(() => {
        window.scrollTo(0, scrollY.value);
    });

    emit('update:modelValue', isMenuOpen.value);
};

const getRouteLink = (item) => {
    if (item.name === 'personal-center') {
        return { name: item.name, query: { tab: 'redeem-code' } };
    }

    return { path: item.path };
};

const openLoginDialog = () => {
    uStore.dialog.register = true;
    isMenuOpen.value = false;
};
</script>

<template>
    <div class="w-fit absolute top-0 right-0 mr-[20px]">
        <AlignJustify
            v-if="!isMenuOpen"
            class="w-[46px] h-[46px] mt-[12px]"
            @click="openMenu"
        />

        <Teleport to="body">
            <div
                v-if="isMenuOpen"
                class="w-dvw h-dvh fixed top-0 left-0 z-50 backdrop-blur-[10px]"
            >
                <X
                    v-if="isMenuOpen"
                    class="w-[46px] h-[46px] top-0 right-0 absolute mr-[28px] mt-[38px]"
                    @click.stop="closeMenu"
                />

                <div class="w-full h-fit top-0 mt-20">
                    <ul
                        class="flex-col flex justify-center text-left pl-[28px]"
                    >
                        <RouterLink
                            v-for="item in officialMenuItems"
                            :key="item.label"
                            :to="getRouteLink(item)"
                            @click="closeMenu"
                            class="font-extrabold"
                        >
                            <li
                                class="nav-item"
                                :class="{
                                    'active-underline':
                                        $route.path === item.path
                                }"
                            >
                                <h3
                                    class="font-extrabold text-[#001b3b] font-stretch-90"
                                >
                                    {{ item.label }}
                                </h3>
                            </li>
                        </RouterLink>
                    </ul>
                </div>

                <div class="w-full h-fit top-0 mt-[120px]">
                    <ul
                        class="flex justify-center items-center gap-x-4 mt-[-60px]"
                    >
                        <li v-if="!uStore.isLoggin" class="btn-login">
                            <a
                                @click="openLoginDialog"
                                class="cursor-pointer font-bold"
                            >
                                {{ officialLoginItem.label }}
                            </a>
                        </li>
                        <li v-else>
                            <RouterLink
                                to="/personal-center"
                                @click="closeMenu"
                            >
                                <div class="flex flex-col items-center">
                                    <img
                                        class="w-20 h-10"
                                        :src="
                                            getVIPImage(
                                                uStore.officialProfile.vip
                                            )
                                        "
                                        alt="VIP Level"
                                    />
                                    <span
                                        class="font-bold text-lg text-center text-red-600"
                                    >
                                        {{ uStore.officialProfile.nickName }}
                                    </span>
                                </div>
                            </RouterLink>
                        </li>
                        <li>
                            <button
                                type="button"
                                @click="openPlayNow"
                                class="btn-play-now font-bold font-stretch-90"
                            >
                                {{ playNowItem[0].label }}
                            </button>
                        </li>
                    </ul>
                </div>
                <div class="flex flex-col text-left text-sm pl-7 gap-y-4 mt-4">
                    <a
                        href="mailto:CS@9453VIP.com"
                        class="flex items-center gap-x-2 w-fit"
                        target="_blank"
                    >
                        <Mail :size="32" class="text-white" />
                        <div class="flex flex-col">
                            <span class="text-shadow-custom text-yellow-300">
                                客服信箱
                            </span>
                            <span class="text-shadow-custom text-white">
                                CS@9453vip.com
                            </span>
                        </div>
                    </a>
                    <a
                        href="https://lin.ee/kotW071"
                        class="flex items-center gap-x-2 w-fit"
                        target="_blank"
                    >
                        <img
                            src="@/assets/images/official/line.png"
                            class="w-8 h-8"
                            alt="LINE"
                        />
                        <div class="flex flex-col">
                            <span class="text-shadow-custom text-yellow-300">
                                官方LINE@
                            </span>
                            <span class="text-shadow-custom text-white">
                                @9453vip
                            </span>
                        </div>
                    </a>
                </div>
            </div>
        </Teleport>
    </div>
</template>

<style scoped>
.btn-login {
    width: 120px;
    height: 40px;
    background-image: linear-gradient(135deg, #ff8700, #ff3700);
    box-shadow:
        0 8px 16px 0 rgba(251, 87, 35, 0.48),
        inset 0 -3px 0 0 rgba(251, 141, 35, 0.72),
        inset 0 2px 4px 0 rgba(250, 250, 250, 0.32);
    color: #fafafa;
    text-shadow: 1px 1px 0 rgba(0, 27, 59, 0.48);
    border-radius: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    font-size: 14px;
    font-weight: 800;
    color: #fafafa;
    text-shadow: 1px 1px 0 rgba(0, 27, 59, 0.48);
}

.btn-play-now {
    width: 120px;
    height: 40px;
    background-image: linear-gradient(110deg, #00dda4, #03a57b);
    box-shadow:
        0 8px 16px 0 rgba(3, 165, 123, 0.48),
        inset -2px -4px 2px 0 rgba(0, 221, 164, 0.72),
        inset 0 2px 1px 0 rgba(255, 253, 247, 0.48);
    color: #fafafa;
    text-shadow: 1px 1px 0 rgba(0, 27, 59, 0.48);
    border-radius: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    margin: 0 16px;
    font-size: 14px;
    font-weight: 800;
    color: #fafafa;
    text-shadow: 1px 1px 0 rgba(0, 27, 59, 0.48);
    cursor: pointer;
}
</style>
