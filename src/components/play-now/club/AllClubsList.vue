<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { X } from 'lucide-vue-next';
import { Search } from 'lucide-vue-next';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { allClubsList } from '@/api/club';
import userAvatarFrame from '@/assets/images/play-now/user-avatar-frame.png';
import { formatWithCommas } from '@/utils/common';
import { useDynamicPopup } from '@/composables/useDynamicPopup';
import ClubDetailInfoPopup from '../popup/club/ClubDetailInfoPopup.vue';
import constant from '@/utils/constant';
import CreatClubPopup from '../popup/club/CreatClubPopup.vue';
import {
    alertSound,
    isSoundsOpen,
    normalBtnSound,
    setSound
} from '@/utils/soundsManager';

const { openPopup } = useDynamicPopup();
const emit = defineEmits(['componentLoaded', 'openPopupMidair', 'close']);
const searchInput = ref('');
const allClubs = ref([]);
const clubs = ref([]);

const handleSearch = () => {
    setSound(normalBtnSound, isSoundsOpen);
    clubs.value = allClubs.value.filter((club) =>
        club.name.includes(searchInput.value)
    );
};

const { hasClub } = storeToRefs(useUserInfoStore());

const getClubInfo = (club) => {
    setSound(normalBtnSound, isSoundsOpen);
    openPopup(ClubDetailInfoPopup, {
        clubInfo: club,
        hasClub: hasClub.value
    });
};

const getAllClubList = async () => {
    try {
        const result = await allClubsList();
        const { data, code } = result.data;
        if (code === constant.ResponseCode.Success) {
            allClubs.value = data;
            clubs.value = data;
        }
    } catch (err) {
        console.error(err);
    }
};

const openCreateClubPopup = () => {
    setSound(alertSound, isSoundsOpen);
    openPopup(CreatClubPopup, {
        onClosePopup: () => emit('close')
    });
};

watch(
    () => searchInput.value,
    (val) => {
        if (val === '') {
            clubs.value = allClubs.value;
        }
    }
);

onMounted(async () => {
    emit('componentLoaded');
    await getAllClubList();
});
</script>
<template>
    <div class="max-w-[430px] f mx-auto">
        <div class="w-full flex justify-center items-center gap-x-2 mb-3">
            <div class="w-[60%] relative">
                <input
                    type="text"
                    v-model="searchInput"
                    placeholder="請輸入公會名稱 "
                    class="h-8 p-2 pl-3 w-full rounded-full border border-[#8C533A] placeholder:text-sm focus:outline-[#F16327]"
                    @keyup.enter="handleSearch"
                />
                <search
                    class="text-[#8C533A] absolute right-2 top-[50%] -translate-y-[50%] w-[20px] h-[20px] cursor-pointer"
                    @click="handleSearch"
                ></search>
                <X
                    v-show="searchInput.length !== 0"
                    class="absolute text-white bg-[#999999] rounded-full right-8 top-[50%] -translate-y-[50%] cursor-pointer w-[20px] h-[20px]"
                    @click="searchInput = ''"
                />
            </div>
            <ClubButton
                v-if="!hasClub"
                type="confirm"
                text="建立公會"
                class="w-fit text-nowrap"
                @click="openCreateClubPopup"
            />
        </div>
        <div
            class="all-club-list w-full remove-default-scrollbar px-3"
            v-if="clubs.length"
        >
            <ul class="px-1 py-3 flex flex-col gap-y-3 w-full">
                <li
                    v-for="club in clubs"
                    :key="club.id"
                    class="flex bg-white p-2 gap-1 justify-between items-center rounded club-info-board cursor-pointer"
                    @click="getClubInfo(club)"
                >
                    <div class="flex gap-x-2 items-center justify-start w-full">
                        <div class="relative w-[70px]">
                            <img
                                class="w-[55px] h-[55px] rounded-full"
                                :src="club.image"
                                alt=""
                            />
                            <img
                                :src="userAvatarFrame"
                                alt="公會圖片外框"
                                class="w-[55px] h-[55px] rounded-full absolute top-0 left-0 z-1"
                            />
                        </div>
                        <div class="w-full flex flex-col font-extrabold">
                            <div class="text-left">
                                <span class="text-[#333333] text-sm font-bold">
                                    {{ club.name }}
                                </span>
                            </div>
                            <div class="my-0.5">
                                <p
                                    class="text-start text-[#CA3045] text-sm font-bold"
                                >
                                    等級: {{ club.level }}
                                </p>
                            </div>
                            <div class="flex items-center gap-x-1">
                                <img
                                    class="w-[26px]"
                                    src="@/assets/images/play-now/icon_safebox.webp"
                                    alt=""
                                />
                                <div class="flex flex-col items-center">
                                    <p
                                        class="text-left text-base text-[#F16327] font-bold"
                                    >
                                        {{ formatWithCommas(club.cahbox, 2) }}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </li>
            </ul>
        </div>
        <div
            v-else="clubs.length === 0"
            class="text-[#666666] font-bold mt-[28vh]"
        >
            搜尋不到公會，請稍後重試
        </div>
    </div>
</template>
<style scoped>
.all-club-list {
    max-width: 430px;
    margin: 0 auto;
    overflow: auto;
    max-height: calc(100vh - 280px);
}

@media screen and (max-width: 400px) {
    .club-info-board {
        padding: 0.5rem;
    }
}
</style>
