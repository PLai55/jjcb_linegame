<script setup>
import { getClubInfo, invitelink } from '@/api/club';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { X } from 'lucide-vue-next';
import { storeToRefs } from 'pinia';
import {
    defineAsyncComponent,
    inject,
    onMounted,
    ref,
    computed,
    watch
} from 'vue';
import GuildIntroEditPopup from '@/components/play-now/popup/GuildIntroEditPopup.vue';
import GuildReportPopup from '@/components/play-now/popup/GuildReportPopup.vue';
import GuildGoldLogPopup from '@/components/play-now/popup/GuildGoldLogPopup.vue';
import GuildTreasurePopup from '@/components/play-now/popup/GuildTreasureAccess.vue';
import GuildDonatePopup from '@/components/play-now/popup/GuildDonatePopup.vue';

import GuildLeaderDistributePropup from '@/components/play-now/popup/GuildLeaderDistributePropup.vue';

import MemberDonationRecordPropup from '@/components/play-now/popup/MemberDonationRecordPropup.vue';
const GuildIntroEdit = ref(false);

const openGuildIntroEditPopup = () => {
    GuildIntroEdit.value = true;
};

const openGuildReport = ref(false);

const openGuildReportPopup = () => {
    openGuildReport.value = true;
};

const GuildGoldLog = ref(false);

const opGuildGoldLogPopup = () => {
    GuildGoldLog.value = true;
};

const GuildTreasureAccess = ref(false);

const opGuildTreasurePopup = () => {
    GuildTreasureAccess.value = true;
};

const GuildDonate = ref(false);
const opGuildDonatePopup = () => {
    GuildDonate.value = true;
};

const GuildLeaderDistribute = ref(false);

const opGuildLeaderDistributePropup = () => {
    GuildLeaderDistribute.value = true;
};
const MemberDonationRecord = ref(false);

const opMemberDonationRecordPropup = () => {
    MemberDonationRecord.value = true;
};

const navigateToPage = inject('navigateToPage');

const emit = defineEmits(['componentLoaded', 'openPopupMidair']);

const { officialProfile } = storeToRefs(useUserInfoStore());
const { getAvatar } = useAvatarStore();

const hasJoinedGuild = true;

// 顯示ID、貢獻度及VIP等級,原本分享連結暫時註解
// const handleShare = async () => {
//     const shareUrl = import.meta.env.VITE_LINE_REDIRECT_FOR_PLAY_URI; // 目前網頁網址
//     const shareTitle = '金金財寶娛樂城'; // 分享標題
//     const shareText = `快來看看 金金財寶娛樂城！`; // 分享文字

//     // 檢查是否支援 Web Share API
//     if (navigator.share) {
//         try {
//             await navigator.share({
//                 title: shareTitle,
//                 text: shareText,
//                 url: shareUrl
//             });
//         } catch (error) {
//             console.error('分享取消或失敗:', error);
//         }
//     } else {
//         copyString(`${shareText} ${shareUrl}`);
//     }
// };

const GuildShare = async () => {
    const res = await invitelink();
    // console.log('api回傳', res);
    const shareUrl = res.data.data.link;
    const shareTitle = '金銀島娛樂城'; // 分享標題
    const shareText = `快來看看 金銀島娛樂城！`; // 分享文字
    if (navigator.share) {
        try {
            await navigator.share({
                title: shareTitle,
                text: shareText,
                url: shareUrl
            });
        } catch (error) {
            console.error('分享取消或失敗:', error);
        }
    } else {
        copyString(`${shareText} ${shareUrl}`);
    }
};

const user = ref({
    is_leader: false,
    is_vice_leader: false
});
// 公會編輯資料
const guildIntro = ref(
    '歡迎加入公會，有任何金幣需求 請洽詢會長每週貢獻最高者額外返還30%金幣'
);
const updateGuildIntro = (newIntro) => {
    guildIntro.value = newIntro;
};

const openMemberList = () => {
    navigateToPage({
        content: defineAsyncComponent(
            () => import('@/components/play-now/GuildMemberList.vue')
        ),
        title: isLeader.value
            ? ['最後登入', '今日', '昨日', '本周', '上週', '階級']
            : ['最後登入', '今日', '昨日', '本周', '上週']
        // title: ['最後登入', '今日', '昨日', '本周', '上週', '階級']
    });
};

const openReviewList = () => {
    navigateToPage({
        content: defineAsyncComponent(
            () => import('@/components/play-now/GuildJoinRequests.vue')
        )
    });
};

const clubInfo = ref(null);

onMounted(async () => {
    emit('componentLoaded');
    try {
        const response = await getClubInfo();

        clubInfo.value = response.data.data;
        // console.log(response);
        // user.value.is_leader = response.data.data.is_leader;
        // user.value.is_vice_leader = response.data.data.is_vice_leader;
        // console.log(' is_leader:', response.data.data.is_leader);
        // console.log(' is_vice_leader:', response.data.data.is_vice_leader);
    } catch (error) {
        console.error('Error fetching club info:', error);
    }
});
const isLeader = computed(() => {
    return user.value.is_leader || user.value.is_vice_leader;
});
</script>

<template>
    <div v-if="!hasJoinedGuild">
        <div class="bg-white py-4 rounded-lg mb-5 text-black">
            上未加入公會,請輸入公會邀請碼進行查詢
        </div>
        <div class="flex justify-center mb-6">
            <div class="relative w-[70%]">
                <input
                    v-model="Confirmnput"
                    type="text"
                    placeholder="請輸入金幣數量"
                    style="
                        height: 35px;
                        text-align: center;
                        border-radius: 10px;
                        width: 100%;
                    "
                />
                <X
                    class="absolute right-[3%] text-[#fff] bg-[#6C727F] rounded-full cursor-pointer top-[50%] transform -translate-y-1/2"
                    @click="ClearInput"
                />
            </div>
        </div>
        <div class="flex justify-center">
            <div
                class="text-sm bg-[#5BC699] text-[#fff] py-2 px-8 rounded-3xl cursor-pointer whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-3xl"
            >
                查詢
            </div>
        </div>
    </div>
    <div v-else>
        <div class="person-info-block">
            <div class="user-box flex-1">
                <div class="user-img">
                    <img
                        :src="
                            getAvatar(
                                officialProfile.seqUserId,
                                officialProfile.avatar
                            )
                        "
                        alt="頭像"
                    />
                </div>
                <div class="name-box-wrapper flex flex-col gap-y-1">
                    <div class="name-box">
                        <div class="w-full flex flex-col gap-y-2 items-start">
                            <div class="text-white flex font-stretch-90 w-full">
                                {{ officialProfile.nickName }}
                            </div>
                            <div
                                class="flex items-center justify-between w-full"
                            >
                                <span class="text-[#FFC100]">等級3</span>

                                <!-- <div
                                class="flex h-fit btn-share px-2.5 py-2 ml-2 cursor-pointer"
                                @click="handleShare"
                                v-if="isLeader"
                            >
                                <div class="text">產生邀請連結</div>
                            </div> -->
                                <div
                                    class="flex h-fit btn-share px-2.5 py-2 ml-2 cursor-pointer"
                                    @click="GuildShare"
                                    v-if="isLeader"
                                >
                                    <div class="text">產生邀請連結</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div
            class="w-full bg-[#fff] py-4 px-1 rounded-md mb-5 flex justify-between items-center gap-4"
        >
            <div>
                <p class="text-left text-[#000] text-sm">{{ guildIntro }}</p>
            </div>
            <div>
                <div
                    class="text-sm bg-[#5BC699] text-[#fff] py-1 px-4 rounded-3xl cursor-pointer whitespace-nowrap relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-3xl"
                    v-if="isLeader"
                    @click="openGuildIntroEditPopup"
                >
                    編輯
                </div>
            </div>
        </div>
        <div class="w-full bg-[#fff] py-4 rounded-xl mb-5 px-1">
            <div class="flex justify-between items-center">
                <div class="flex items-center gap-3">
                    <div>
                        <img
                            class="w-8"
                            src="@/assets/images/play-now/goldIcon.webp"
                            alt=""
                        />
                    </div>
                    <div>
                        <p class="text-sm">公會金庫累積金幣</p>
                        <p v-if="clubInfo" class="text-left text-sm">
                            {{ clubInfo.cahbox }}
                        </p>
                    </div>
                </div>
                <div>
                    <div v-if="isLeader">
                        <div
                            class="text-sm bg-[#5BC699] text-[#fff] py-1 px-4 rounded-[70px] mb-2 cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-3xl"
                            @click="opGuildTreasurePopup"
                        >
                            存取
                        </div>
                        <div
                            class="text-sm bg-[#5BC699] text-[#fff] py-1 px-4 rounded-[70px] cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-3xl"
                            @click="opGuildLeaderDistributePropup"
                        >
                            分配
                        </div>
                    </div>
                    <div
                        v-else
                        class="text-sm bg-[#5BC699] text-[#fff] py-1 px-4 rounded-[70px] cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px]"
                        @click="opGuildDonatePopup"
                    >
                        捐獻
                    </div>
                </div>
            </div>
        </div>
        <div class="w-full bg-[#fff] py-4 px-1 rounded-[10px] mb-5">
            <div class="flex justify-between text-[#000] text-sm">
                <div>會長</div>
                <div>金大俠</div>
            </div>
            <div class="flex justify-between text-[#000] text-sm">
                <div>副會長</div>
                <div>卡波耶拉</div>
            </div>
            <div class="flex justify-between text-[#000] text-sm">
                <div>公會人數</div>
                <div>30/100</div>
            </div>
        </div>
        <div class="mb-[20px] flex justify-center gap-5">
            <div
                class="w-[50%] text-sm bg-[#5BC699] text-[#fff] px-4 py-2 rounded-[70px] cursor-pointer inline-block relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px] whitespace-nowrap"
                @click="openMemberList"
            >
                會員列表
            </div>
            <div
                class="w-[50%] text-sm bg-[#5BC699] text-[#fff] px-4 py-2 rounded-[70px] cursor-pointer inline-block relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-white after:rounded-[28px] whitespace-nowrap"
                v-if="isLeader"
                @click="openReviewList"
            >
                待審核列表
            </div>
            <div class="w-[50%]" v-else>
                <div
                    class="text-[#F4B83F] bg-[#B03C5E] px-4 py-2 rounded-full font-bold cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-[#F4B83F] after:rounded-[28px]"
                    @click="opMemberDonationRecordPropup"
                >
                    捐獻紀錄
                </div>
            </div>
        </div>

        <div class="flex justify-center gap-5 mb-52" v-if="isLeader">
            <div
                class="text-[#F4B83F] bg-[#B03C5E] px-4 py-2 rounded-full w-[50%] font-bold cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-[#F4B83F] after:rounded-[28px]"
                @click="openGuildReportPopup"
            >
                輸贏報表
            </div>
            <div
                class="text-[#F4B83F] bg-[#B03C5E] px-4 py-2 rounded-full w-[50%] font-bold cursor-pointer relative after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-[97%] after:h-[95%] after:border after:border-[#F4B83F] after:rounded-[28px]"
                @click="opGuildGoldLogPopup"
            >
                金庫紀錄
            </div>
        </div>
    </div>

    <GuildIntroEditPopup
        v-model="GuildIntroEdit"
        @close="GuildIntroEdit = false"
        @updateIntro="updateGuildIntro"
    />
    <GuildReportPopup
        v-model="openGuildReport"
        @close="openGuildReport = false"
    />

    <GuildGoldLogPopup v-model="GuildGoldLog" @close="GuildGoldLog = false" />

    <GuildTreasurePopup
        v-model="GuildTreasureAccess"
        @close="GuildTreasureAccess = false"
    />
    <GuildDonatePopup v-model="GuildDonate" @close="GuildDonate = false" />

    <GuildLeaderDistributePropup
        v-model="GuildLeaderDistribute"
        @close="GuildLeaderDistribute = false"
    />
    <MemberDonationRecordPropup
        v-model="MemberDonationRecord"
        @close="MemberDonationRecord = false"
    />
</template>

<style scoped>
.person-info-block {
    display: flex;
    justify-content: space-between;
    flex-direction: row;
    position: relative;
    padding-bottom: 30px;

    /* &::before {
        content: '';
        position: absolute;
        display: block;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 1px;
        background-image: linear-gradient(
            to right,
            rgba(255, 255, 255, 0),
            #bc805d,
            rgba(255, 255, 255, 0)
        );
    } */

    .user-box {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        flex-direction: row;
        text-align: left;

        .user-img {
            width: 96px;
            height: 96px;
            border-radius: 100%;
            margin-right: 8px;
            border: 2px solid #f4b63f;

            .change-img {
                background-image: linear-gradient(90deg, #ad3757, #bd5079);
                border-radius: 100%;
                &::before {
                    content: '';
                    display: block;
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    border: #f4b63f 2px solid;
                    border-radius: 100%;
                }
                &::after {
                    content: '';
                    display: block;
                    position: absolute;
                    width: 60%;
                    height: 60%;
                    left: 50%;
                    top: 50%;
                    transform: translate(-50%, -50%);
                    background-image: url('@/assets/images/play-now/icon-photo.webp');
                    background-position: center;
                    background-repeat: no-repeat;
                    background-size: contain;
                }
            }

            img {
                width: 100%;
                height: 100%;
                border-radius: 100%;
                position: relative;
                pointer-events: none;
                vertical-align: middle;
                border: 0;
            }
        }

        .name-box-wrapper {
            width: calc(100% - 96px);

            .name-box {
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-direction: row;

                p {
                    margin: 0;
                    font-size: 14px;
                    color: #f4b63f;
                }

                .user-name {
                    font-size: 1rem;
                    font-weight: 800;
                    display: flex;
                    justify-content: flex-start;
                    align-items: center;
                    flex-direction: row;
                    color: #ffffff;
                }

                .user-level {
                    margin-bottom: 8px;
                    background-image: linear-gradient(
                        to bottom,
                        #fbc323,
                        #fde397
                    );
                    text-shadow: 1px 1px 0 #fff8e4;
                }
            }
        }
    }
}
.btn-share {
    position: relative;
    /* padding: 8px; */
    border-radius: 100%;
    /* display: flex; */
    /* justify-content: center; */
    /* align-items: center; */
    flex-direction: row;
    border-radius: 28px;
    background-image: linear-gradient(90deg, #ad3757, #bd5079);
    white-space: nowrap;

    &::after {
        content: '';
        display: block;
        position: absolute;
        width: 93%;
        height: 86%;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        border: #f4b63f 1px solid;
        border-radius: 28px;
    }

    .text {
        width: 100%;
        height: 100%;
        color: #fbc232;
        border-radius: 100px;
        display: flex;
        font-weight: 800;
        justify-content: center;
        align-items: center;
        flex-direction: row;
    }
}
.account-info-box {
    width: 100%;
    border-radius: 16px;
    display: flex;
    justify-content: center;
    align-items: flex-center;
    flex-direction: column;
    position: relative;
    padding-top: 10px;
    padding-bottom: 10px;

    &::before {
        content: '';
        position: absolute;
        display: block;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 1px;
        background-image: linear-gradient(
            to right,
            rgba(255, 255, 255, 0),
            #bc805d,
            rgba(255, 255, 255, 0)
        );
    }

    .info-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-direction: row;
        color: #efba31;

        p {
            font-size: 12px;
            margin-top: -4px;
        }
    }

    .info-content {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-direction: row;

        .my-money {
            /* width: calc((100% - 24px) / 2); */
            width: 100%;
            color: #efba31;
            text-shadow: 2px 2px 2px rgba(0, 0, 0, 0.831);
            font-size: 40px;
            font-weight: 800;
            line-height: 1;
            left: 0;
            letter-spacing: 2px;
            text-align: left;

            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            flex-direction: row;

            .refresh {
                padding-right: 12px;
                padding-top: 8px;
            }
        }
    }

    .info-footer {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-direction: row;
        font-size: 12px;
        color: #e4a4a5;
    }
}

.rotate-animation {
    animation: rotate 1s linear;
}

@keyframes rotate {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(-360deg);
    }
}

/* 加入過渡效果讓hover更順暢 */
.refresh svg {
    transition: transform 0.2s ease;
}

.refresh:hover svg {
    transform: scale(1.1);
}

@media screen and (max-width: 390px) {
    .person-info-block .user-box .user-img {
        width: 80px;
        height: 80px;
        margin-right: 6px;
    }

    .person-info-block .user-box .name-box-wrapper {
        width: calc(100% - 80px);
    }

    .person-info-block .user-box .name-box-wrapper .name-box .user-name {
        font-size: 16px;
    }

    .person-info-block .user-box .name-box-wrapper .name-box .btn-share {
        padding: 6px 10px;
        margin-left: 8px;
    }

    .person-info-block .user-box .name-box-wrapper .name-box .btn-share .text {
        font-size: 14px;
    }
}
</style>
