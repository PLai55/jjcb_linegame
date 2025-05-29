<script setup>
import { getClubInfo, inviteLink, agreerights } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import ClubDonateRecordPropup from '@/components/play-now/popup/club/ClubDonateRecordPropup.vue';
import { useClipboard } from '@/composables/useClipboard';
import { usePoup } from '@/composables/usePopup';
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import { Files, Share2 } from 'lucide-vue-next';
import {
    computed,
    defineAsyncComponent,
    inject,
    markRaw,
    onMounted,
    reactive,
    ref
} from 'vue';
import ClubAssignAmountPropup from '../popup/club/ClubAssignAmountPropup.vue';
import ClubCasboxAccess from '../popup/club/ClubCasboxAccess.vue';
import ClubDonatePopup from '../popup/club/ClubDonatePopup.vue';
import ClubGoldLogPopup from '../popup/club/ClubGoldLogPopup.vue';
import ClubIntroEditPopup from '../popup/club/ClubIntroEditPopup.vue';
import ClubWinLoseReportPopup from '../popup/club/ClubWinLoseReportPopup.vue';
import ClubInfo from './ClubInfo.vue';
import { useClubStore } from '@/stores/clubStore';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
const { open } = usePoup();
const { copyToClipboard } = useClipboard();

const emit = defineEmits(['componentLoaded', 'openPopupMidair']);

const navigateToPage = inject('navigateToPage');
const setReturnable = inject('setReturnable');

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
    name: ''
});

const isLeader = computed(() => {
    return clubInfo.is_leader || clubInfo.is_vice_leader;
});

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
            copyString(`${shareText} ${shareUrl}`);
        }
    } catch (error) {
        console.error('分享取消或失敗:', error);
    }
};

const openMemberList = () => {
    navigateToPage({
        content: markRaw(
            defineAsyncComponent(
                () => import('@/components/play-now/club/ClubMemberList.vue')
            )
        ),
        title: clubInfo.is_leader ? ['最後登入', '階級'] : ['最後登入']
    });
    setReturnable(true);
};

const openReviewList = () => {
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

const openDonate = () => {
    open(ClubDonatePopup, {
        cashbox: clubInfo.cahbox,
        onRefresh: async () => {
            await getInfo();
        }
    });
};

const openEdit = () => {
    open(ClubIntroEditPopup, {
        defaultValue: clubInfo.info,
        onRefresh: async () => {
            await getInfo();
        }
    });
};

const openTreasure = () => {
    open(ClubCasboxAccess, {
        cashbox: clubInfo.cahbox,
        onRefresh: async () => {
            await getInfo();
        }
    });
};

const openAssing = () => {
    open(ClubAssignAmountPropup, {
        cashbox: clubInfo.cahbox,
        onRefresh: async () => {
            await getInfo();
        }
    });
};

const openWinLoseRepost = () => {
    open(ClubWinLoseReportPopup, {
        clubInfo: clubInfo
    });
};
const agreed = ref(false);

const userInfoStore = useUserInfoStore();
const agreebtn = async () => {
    try {
        const res = await agreerights();
        userInfoStore.officialProfile.isClubRights = true;
        await userInfoStore.updateUserInformation();
        console.log('俱樂部權益送出成功：', res);
    } catch (error) {
        console.log('俱樂部權益送出失敗', error);
    }
};
onMounted(async () => {
    await getInfo();
    emit('componentLoaded');
    // 測試用的
    // userInfoStore.officialProfile.isClubRights = false;
});
</script>

<template>
    <div class="-translate-y-8 px-6 h-80dvh pb-10 overflow-y-auto">
        <div class="flex flex-col items-center gap-y-4">
            <div v-if="!userInfoStore.officialProfile.isClubRights">
                <div>
                    <div class="gradient-divider-text py-2 my-5">
                        <span
                            class="text-white bg-[#B07F61] py-2 px-6 rounded-full inset-shadow-custom"
                        >
                            公會權益
                        </span>
                    </div>
                    <div class="text-[#EBE5D4] text-xs text-left mb-2">
                        公會長的權利與義務
                    </div>
                    <ul
                        class="list-decimal text-left text-[#EBE5D4] text-xs pl-4"
                    >
                        <li class="mb-2">
                            維持公會名譽與團隊秩序，是公會中權利最大的靈魂人物，但若公會長行為不檢，經查證屬實處以停權者，「金金財寶」有權以副會長或最早加入公會之會員取代該公會會長職務。若無指定之人選則於會長停權起算之七天後，解散該公會組織。
                        </li>
                        <li class="mb-2">
                            具有同意或拒絕新會員加入的資格、強制踢除某成員的權利。
                        </li>
                        <li class="mb-2">
                            會長將是”「金金財寶」與各公會直接聯絡的對象，因此請會長務必填寫正確的聯絡方式，例如電話、EMail等。若有異動時可聯繫客服更新、修改個人資料。
                        </li>
                        <li class="mb-2">
                            會長若要卸任或解散公會，可聯繫客服進行處理。
                        </li>
                        <li class="mb-2">
                            超過一個月未上線者，「金金財寶」有權廢除該會長權利。
                        </li>
                        <li class="mb-2">
                            公會會長領取公會金庫內金幣之後的任何操作與分配皆屬公會會長與會員之間的個人操作，「金金財寶」一概不負責任。
                        </li>
                    </ul>
                </div>

                <label
                    class="flex items-center gap-2 text-sm mb-4 text-[rgba(255,248,226,1)] mt-10"
                >
                    <input type="checkbox" v-model="agreed" />
                    我已閱讀並同意上述公會權益與規則
                </label>
                <ClubButton
                    :disabled="!agreed"
                    text="進入公會"
                    type="primary"
                    size="md"
                    @click="agreebtn"
                />
            </div>
            <div v-else class="flex flex-col items-center gap-y-4 w-full">
                <ClubInfo :clubInfo="clubInfo">
                    <template v-if="clubInfo.is_leader" #inviteLink>
                        <button
                            class="flex h-fit w-fit text-[#fbc232] btn-share py-2 items-center px-2.5"
                            @click="shareClubInvite"
                        >
                            <Share2 />
                            <div class="text">產生邀請連結</div>
                        </button>
                    </template>
                    <template v-if="clubInfo.is_leader" #inviteCode>
                        <div
                            class="flex flex-col items-start xs:flex-row w-full"
                        >
                            <span style="color: #fff8e2">公會邀請碼：</span>
                            <div
                                class="text-[#fbc232] flex items-center justify-between flex-1 gap-x-1"
                            >
                                {{ clubInfo.code }}
                                <Files
                                    class="justify-self-end text-white cursor-pointer"
                                    :size="20"
                                    @click="copyToClipboard(clubInfo.code)"
                                />
                            </div>
                        </div>
                    </template>
                </ClubInfo>

                <div
                    class="w-full bg-white py-4 px-1 rounded-md flex justify-between items-center gap-4"
                >
                    <p class="text-left font-bold break-words w-0 flex-1">
                        {{ clubInfo.info }}
                    </p>
                    <ClubButton
                        v-if="clubInfo.is_leader"
                        text="編輯"
                        type="primary"
                        @click="openEdit"
                    />
                </div>
                <div class="w-full bg-white p-2 rounded-xl">
                    <div class="flex justify-between items-center">
                        <div class="flex items-center gap-3">
                            <img
                                class="w-10"
                                src="@/assets/images/play-now/icon_safebox.webp"
                                alt=""
                            />
                            <div class="flex flex-col items-start gap-y-2">
                                <p class="text-sm text-yellow-400">
                                    公會金庫累積金幣
                                </p>
                                <p
                                    class="text-left text-lg text-black font-bold"
                                >
                                    {{ formatWithCommas(clubInfo.cahbox, 2) }}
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
                    class="w-full text-black bg-white py-4 px-1 rounded-xl mb-5"
                >
                    <div class="flex justify-between">
                        <div class="font-bold">會長</div>
                        <div class="font-bold">{{ clubInfo.leader_name }}</div>
                    </div>
                    <div class="flex justify-between">
                        <div class="font-bold">副會長</div>
                        <div class="font-bold">
                            {{ clubInfo.vice_leader_name }}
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
                <div
                    class="flex flex-wrap justify-center items-center gap-2"
                    :class="[isLeader ? 'flex-row' : 'flex-col']"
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
                            @click="open(ClubGoldLogPopup)"
                        />
                    </template>
                    <template v-else>
                        <ClubButton
                            text="捐獻紀錄"
                            type="secondary"
                            size="md"
                            @click="open(ClubDonateRecordPropup)"
                        />
                    </template>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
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
    background-image: linear-gradient(90deg, #ad3757, #bd5079);
    white-space: nowrap;

    &::after {
        content: '';
        display: block;
        position: absolute;
        width: 100%;
        height: 90%;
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
