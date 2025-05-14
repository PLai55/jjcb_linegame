<script setup>
import { RouterLink } from 'vue-router';
import {
    officialMenuItems,
    officialLoginItem,
    playNowItem
} from '@/router/index.js';
import { openPlayNow, getVIPImage } from '@/utils/common';
import { useUserInfoStore } from '@/stores/useUserInfoStore';

const uStore = useUserInfoStore();

const getRouteLink = (item) => {
    if (item.name === 'personal-center') {
        return { name: item.name, query: { tab: 'redeem-code' } };
    }
    return { path: item.path };
};
</script>

<template>
    <div class="h-full flex justify-between items-center lg:w-[70%] w-full">
        <div>
            <img
                class="w-20"
                src="@/assets/images/official/gold-sliver.webp"
                alt=""
            />
        </div>
        <!-- <ul class="flex-grow flex justify-center pl-[84px]">
            <RouterLink
                v-for="item in officialMenuItems"
                :key="item.label"
                :to="getRouteLink(item)"
                class="font-extrabold"
            >
                <li
                    class="nav-item"
                    :class="{
                        'active-underline': $route.path.startsWith(item.path)
                    }"
                >
                    <p class="font-extrabold text-[white] font-stretch-90">
                        {{ item.label }}
                    </p>
                </li>
            </RouterLink>
        </ul> -->

        <ul class="flex justify-end">
            <!-- <li
                v-if="!uStore.isLoggin"
                class="btn-login px-6 mt-3 font-stretch-90"
            >
                <a
                    @click="uStore.dialog.register = true"
                    class="cursor-pointer font-bold"
                >
                    {{ officialLoginItem.label }}
                </a>
            </li>
            <li class="px-6 font-stretch-90" v-else>
                <RouterLink to="/personal-center">
                    <div class="flex flex-col items-center">
                        <img
                            class="w-20 h-10"
                            :src="getVIPImage(uStore.officialProfile.vip)"
                            alt="VIP Level"
                        />
                        <span class="font-bold text-lg text-red-600">
                            {{
                                uStore.officialProfile.nickName ||
                                uStore.lineProfile.displayName
                            }}
                        </span>
                    </div>
                </RouterLink>
            </li> -->
            <li class="">
                <button
                    type="button"
                    @click="openPlayNow"
                    class="text-white bg-gradient-to-b from-[#FAD0A4] to-[#AB6922] px-3 py-1 rounded-md"
                >
                    <!-- {{ playNowItem[0].label }} -->
                    立即遊玩
                </button>
            </li>
        </ul>
    </div>
</template>

<style scoped>
.nav-item {
    padding: 20px 26px;
    cursor: pointer;
}

.nav-item:hover {
    background-color: rgba(0, 0, 0, 0.05);
}

.active-underline {
    position: relative;
}

.active-underline::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 8px;
    border-radius: 6px 6px 0 0;
    background-image: linear-gradient(115deg, #61a2ff, #0033ff);
}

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
