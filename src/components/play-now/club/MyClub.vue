<script setup>
import { getClubInfo, inviteLink, noNeedApproveSwitch } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import ClubDonateRecordPropup from '@/components/play-now/popup/club/ClubDonateRecordPropup.vue';
import { useClipboard } from '@/composables/useClipboard';
import { useDynamicPopup } from '@/composables/useDynamicPopup';
import constant from '@/utils/constant';
import { Files, Share2 } from 'lucide-vue-next';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import LeaveOrDisbandClubPopup from '../popup/club/LeaveOrDisbandClubPopup.vue';
import clubDefaultImage from '@/assets/images/play-now/club-default-image.webp';
import {
    normalBtnSound,
    setSound,
    isSoundsOpen,
    subMenuBtnSound
} from '@/utils/soundsManager';
import {
    computed,
    defineAsyncComponent,
    inject,
    markRaw,
    onMounted,
    provide,
    reactive,
    toRef
} from 'vue';
import ClubAssignAmountPropup from '../popup/club/ClubAssignAmountPropup.vue';
import ClubCasboxAccess from '../popup/club/ClubCasboxAccess.vue';
import ClubDonatePopup from '../popup/club/ClubDonatePopup.vue';
import ClubGoldLogPopup from '../popup/club/ClubGoldLogPopup.vue';
import ClubIntroEditPopup from '../popup/club/ClubIntroEditPopup.vue';
import ClubWinLoseReportPopup from '../popup/club/ClubWinLoseReportPopup.vue';
import ClubInfo from './ClubInfo.vue';
import NumberCounter from '@/components/data-entry/NumberCounter.vue';
import { storeToRefs } from 'pinia';
import { useReminderPopup } from '@/composables/useReminderPopup';
import { resolve } from 'vue-carousel-3d';
import { isValid } from 'date-fns';

const { openPopup } = useDynamicPopup();
const { copyToClipboard } = useClipboard();
const emit = defineEmits(['componentLoaded', 'openPopupMidair', 'close']);
const { showReminder } = useReminderPopup();
const popupManager = inject('popupManager');
const { navigateToPage, setReturnable } = popupManager;
const { hasClub } = storeToRefs(useUserInfoStore());
const clubInfo = reactive({
    id: null,
    cahbox: 0,
    code: '',
    image: '',
    info: '',
    is_leader: false,
    is_vice_leader: false,
    leader_name: '',
    vice_leader_name: '',
    level: 0,
    max_member_count: 0,
    member_count: 0,
    name: '',
    cannot_leave: false,
    club_count: 0
});
provide('clubName', toRef(clubInfo, 'name'));
const isLeader = computed(() => {
    return clubInfo.is_leader || clubInfo.is_vice_leader;
});

const noNeedApprovedTriger = async () => {
    clubInfo.noneed_approve = !clubInfo.noneed_approve;
    try {
        const payload = {
            club_id: clubInfo.id,
            noneed_approve: clubInfo.noneed_approve
        };
        const res = await noNeedApproveSwitch(payload);
        const { code } = res.data;
        if (code === constant.ResponseCode.Success) {
            await showReminder('設定成功');
        } else {
            await showReminder('設定失敗');
        }
    } catch (err) {
        console.error(err);
    }
};
const shareClubInvite = async () => {
    try {
        const res = await inviteLink();
        const shareUrl = res.data.data.link;
        const shareTitle = '金金財寶娛樂城'; // 分享標題
        const shareText = `快來看看 金金財寶娛樂城！`; // 分享文字

        if (navigator.share) {
            await navigator.share({
                title: shareTitle,
                text: shareText,
                url: shareUrl
            });
        } else {
            copyToClipboard(`${shareText} ${shareUrl}`);
        }
    } catch (error) {
        console.error('分享取消或失敗:', error);
    } finally {
        setSound(normalBtnSound, isSoundsOpen);
    }
};

const openMemberList = () => {
    setSound(normalBtnSound, isSoundsOpen);
    navigateToPage({
        content: markRaw(
            defineAsyncComponent(
                () => import('@/components/play-now/club/ClubMemberList.vue')
            )
        ),
        title: clubInfo.is_leader
            ? ['最後登入', '階級', '貢獻排行榜']
            : ['最後登入', '貢獻排行榜']
    });
    setReturnable(true);
};

const openReviewList = () => {
    setSound(normalBtnSound, isSoundsOpen);
    navigateToPage({
        content: markRaw(
            defineAsyncComponent(
                () => import('@/components/play-now/club/ClubJoinRequests.vue')
            )
        )
    });
    setReturnable(true);
};

const getInfo = async () => {
    try {
        const resp = await getClubInfo();

        const { code, data } = resp.data;
        if (code === constant.ResponseCode.Success) {
            Object.assign(clubInfo, data);
        }
    } catch (error) {
        console.error('Error:', error);
    }
};

// 檢查圖片url是否有效
const checkImageUrl = (url) => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
            resolve(true); // 返回true表示有效
        };
        img.onerror = () => {
            resolve(false); // 返回false表示无效
        };
        img.src = url;
    });
};

const openDonate = () => {
    setSound(normalBtnSound, isSoundsOpen);
    openPopup(ClubDonatePopup, {
        cashbox: clubInfo.cahbox,
        onRefresh: async () => {
            console.log('Donated!!!');
            await getInfo();
        }
    });
};

const openEdit = () => {
    setSound(normalBtnSound, isSoundsOpen);
    openPopup(ClubIntroEditPopup, {
        defaultValue: clubInfo.info,
        onRefresh: async () => {
            await getInfo();
        }
    });
};

const openTreasure = () => {
    setSound(normalBtnSound, isSoundsOpen);
    openPopup(ClubCasboxAccess, {
        cashbox: clubInfo.cahbox,
        onRefresh: async () => {
            await getInfo();
        }
    });
};

const openAssing = () => {
    setSound(normalBtnSound, isSoundsOpen);
    openPopup(ClubAssignAmountPropup, {
        cashbox: clubInfo.cahbox,
        onRefresh: async () => {
            await getInfo();
        }
    });
};

const openWinLoseRepost = () => {
    setSound(normalBtnSound, isSoundsOpen);
    openPopup(ClubWinLoseReportPopup, {
        clubInfo: clubInfo
    });
};

const openGoldLog = () => {
    setSound(normalBtnSound, isSoundsOpen);
    openPopup(ClubGoldLogPopup);
};

const openLeaveOrDisbandClub = (action) => {
    setSound(subMenuBtnSound, isSoundsOpen);
    openPopup(LeaveOrDisbandClubPopup, {
        currentClubInfo: clubInfo.name,
        action: action,
        onClosePopup: () => {
            emit('close');
        }
    });
};

onMounted(async () => {
    if (hasClub.value) {
        await getInfo();
    }
    checkImageUrl(clubInfo.image).then((isValid) => {
        if (isValid) {
            return;
        } else {
            clubInfo.image = clubDefaultImage;
        }
    });
    emit('componentLoaded');
});
</script>

<template>
    <div
        class="-translate-y-8 px-6 h-80dvh pb-10 overflow-y-auto mx-auto my-club-display-area"
    >
        <div class="flex flex-col items-center gap-y-4">
            <div class="flex flex-col items-center gap-y-4 w-full flex-wrap">
                <ClubInfo :clubInfo="clubInfo" @close="emit('close')">
                    <template v-if="clubInfo.is_leader" #inviteLink>
                        <div class="flex justify-between items-center">
                            <button
                                class="flex btn-share items-center"
                                @click="shareClubInvite"
                            >
                                <Share2
                                    :stroke-width="2"
                                    :class="'text-white h-5 w-8'"
                                />
                                <div class="text">分享連結</div>
                            </button>
                            <div
                                v-if="
                                    clubInfo.is_leader &&
                                    clubInfo.switch_no_approve
                                "
                                for="no-review-needed-switch"
                                class="text-[#666666] no-review-needed-switch-area"
                                @click="noNeedApprovedTriger"
                            >
                                <div
                                    class="checked-sign"
                                    v-if="clubInfo.noneed_approve"
                                ></div>
                                <span>不需審核</span>
                            </div>
                        </div>
                    </template>
                    <template v-if="clubInfo.is_leader" #inviteCode>
                        <div
                            class="flex flex-col items-start xs:flex-row text-[14px]"
                        >
                            <span style="color: #333333">公會邀請碼：</span>
                            <div
                                class="text-[#CA3045] flex items-center justify-start flex-1 font-bold"
                            >
                                {{ clubInfo.code }}
                                <Files
                                    class="justify-self-end text-[#DE853C] cursor-pointer ml-2"
                                    :size="20"
                                    @click="copyToClipboard(clubInfo.code)"
                                />
                            </div>
                        </div>
                    </template>
                </ClubInfo>
                <div
                    class="relative mx-auto text-left font-semibold break-words text-[#666666] text-[15px] whitespace-pre-line club-info-board w-full bg-white club-intro-board"
                    style="padding-right: 0"
                >
                    <p
                        class="w-full h-full overflow-auto max-h-[180px] remove-default-scrollbar"
                    >
                        {{
                            clubInfo.info
                                ? clubInfo.info
                                : '這個人很懶，甚麼都沒留下。'
                        }}
                    </p>
                    <button
                        v-if="clubInfo.is_leader"
                        class="club-btn-primary club-btn absolute top-1/2 right-[15px] -translate-y-[50%]"
                        @click="openEdit"
                    >
                        編輯
                    </button>
                </div>

                <div class="w-full bg-white p-2 rounded-xl club-info-board">
                    <div class="flex justify-between items-center">
                        <div class="flex items-center gap-3">
                            <img
                                class="w-[2.5rem]"
                                src="@/assets/images/play-now/icon_safebox.webp"
                                alt=""
                            />
                            <div class="flex flex-col items-start">
                                <p
                                    class="text-[15px] font-extrabold text-[#666666]"
                                >
                                    公會金庫累積金幣
                                </p>
                                <p
                                    class="text-left text-lg text-[#F16327] font-bold"
                                >
                                    <NumberCounter
                                        class="text-left text-lg text-[#F16327] font-bold"
                                        :end="clubInfo.cahbox"
                                    />
                                </p>
                            </div>
                        </div>
                        <div
                            v-if="clubInfo.is_leader"
                            class="flex flex-col gap-y-4"
                        >
                            <ClubButton
                                text="存取"
                                type="primary"
                                @click="openTreasure"
                            />
                            <ClubButton
                                text="分配"
                                type="primary"
                                @click="openAssing"
                            />
                        </div>
                        <div v-else>
                            <ClubButton
                                text="捐獻"
                                type="primary"
                                @click="openDonate"
                            />
                        </div>
                    </div>
                </div>
                <div
                    class="w-full text-[#666666] bg-white py-4 px-1 rounded-xl mb-5 club-info-board"
                >
                    <div class="flex justify-between">
                        <div class="font-bold">會長</div>
                        <div class="font-bold">{{ clubInfo.leader_name }}</div>
                    </div>
                    <div class="flex justify-between">
                        <div class="font-bold">副會長</div>
                        <div class="font-bold">
                            {{
                                clubInfo.vice_leader_name
                                    ? clubInfo.vice_leader_name
                                    : '-'
                            }}
                        </div>
                    </div>
                    <div class="flex justify-between">
                        <div class="font-bold">公會人數</div>
                        <div>
                            <span class="font-bold">
                                {{ clubInfo.member_count }}
                            </span>
                            /
                            <span class="font-bold">
                                {{ clubInfo.max_member_count }}
                            </span>
                        </div>
                    </div>
                </div>
                <div class="w-full flex justify-center">
                    <div
                        class="club-btn-wrapper flex flex-wrap items-center gap-x-3 gap-y-3 flex-row justify-center"
                    >
                        <ClubButton
                            text="會員列表"
                            type="primary"
                            size="md"
                            @click="openMemberList"
                        />
                        <template v-if="isLeader">
                            <ClubButton
                                text="待審核列表"
                                type="primary"
                                size="md"
                                @click="openReviewList"
                            />
                            <ClubButton
                                text="輸贏報表"
                                type="secondary"
                                size="md"
                                @click="openWinLoseRepost"
                            />
                            <ClubButton
                                text="金庫紀錄"
                                type="secondary"
                                size="md"
                                @click="openGoldLog"
                            />
                        </template>
                        <template v-else>
                            <ClubButton
                                text="捐獻紀錄"
                                type="secondary"
                                size="md"
                                @click="
                                    () => {
                                        setSound(normalBtnSound, isSoundsOpen);
                                        openPopup(ClubDonateRecordPropup);
                                    }
                                "
                            />
                        </template>
                        <div
                            v-if="!clubInfo.is_leader && !clubInfo.cannot_leave"
                        >
                            <ClubButton
                                text="退出公會"
                                type="delete"
                                size="md"
                                @click="openLeaveOrDisbandClub('leave')"
                            />
                        </div>
                        <div v-if="clubInfo.is_leader">
                            <ClubButton
                                text="解散公會"
                                type="delete"
                                size="md"
                                @click="openLeaveOrDisbandClub('disband')"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.my-club-display-area {
    max-height: calc(100vh - 190px);
    /* 隱藏滾動條但保持滾動功能 */
    scrollbar-width: none;
    /* Firefox */
    -ms-overflow-style: none;

    /* IE and Edge */
    &::-webkit-scrollbar {
        display: none;
        /* Chrome, Safari and Opera */
    }
}
.gradient-divider-text {
    position: relative;
    z-index: 5;
}
.gradient-divider-text::after {
    content: '';
    width: 100%;
    height: 1px;
    background-image: linear-gradient(
        to right,
        rgba(255, 255, 255, 0),
        #bc805d,
        rgba(255, 255, 255, 0)
    );
    display: block;
    position: absolute;
    top: 50%;
    z-index: -4;
}
.inset-shadow-custom {
    box-shadow:
        inset 2px 2px 1px 0 rgba(255, 255, 255, 0.247),
        inset -2px -2px 1px 0 #68343f;
}
.person-info-block {
    display: flex;
    justify-content: space-between;
    flex-direction: row;
    position: relative;
    padding-bottom: 30px;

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
    flex-direction: row;
    border-radius: 28px;
    background-image: linear-gradient(to bottom, #de853c, #982300);
    white-space: nowrap;
    width: 50%;
    max-width: 120px;
    padding: 8px;
    box-shadow: 0 4px 10px 0 rgba(0, 0, 0, 0.25);
    .text {
        font-size: 14px;
        color: #ffffff;
        display: flex;
        font-weight: 800;
        justify-content: center;
        align-items: center;
        flex-direction: row;
    }
}

.no-review-needed-switch-area {
    cursor: pointer;
    position: relative;
    &::after {
        width: 15px;
        height: 15px;
        border: 1px solid #666666;
        content: '';
        position: absolute;
        top: 50%;
        left: -18px;
        transform: translateY(-50%);
    }
    .checked-sign {
        position: absolute;
        top: 0px;
        left: -18px;
        height: 10px;
        width: 20px;
        border-left: 3px solid #09ac00;
        border-bottom: 3px solid #09ac00;
        transform: rotate(-45deg);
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

.club-intro-board {
    padding: 20px 15px;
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
