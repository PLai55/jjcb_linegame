<script setup>
import { getClubInfo, getInfoSimple, invitelink } from '@/api/club';
import GuildButton from '@/components/data-entry/buttons/ClubButton.vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import GuildDonatePopup from '@/components/play-now/popup/GuildPopup/GuildDonatePopup.vue';
// import GuildGoldLogPopup from '@/components/play-now/popup/GuildPopup/GuildGoldLogPopup.vue';
// import GuildIntroEditPopup from '@/components/play-now/popup/GuildPopup/GuildIntroEditPopup.vue';
// import GuildLeaderDistributePropup from '@/components/play-now/popup/GuildPopup/GuildLeaderDistributePropup.vue';
import GuildReportPopup from '@/components/play-now/popup/GuildPopup/GuildReportPopup.vue';
// import GuildTreasurePopup from '@/components/play-now/popup/GuildPopup/GuildTreasureAccess.vue';
import { showReminder } from '@/components/play-now/popup/popupService';
import { useClipboard } from '@/composables/useClipboard';
import { usePoup } from '@/composables/usePopup';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { formatWithCommas } from '@/utils/common';
import constant from '@/utils/constant';
import { Files, Share2, X } from 'lucide-vue-next';
import { storeToRefs } from 'pinia';
import {
    computed,
    defineAsyncComponent,
    inject,
    onMounted,
    reactive,
    ref,
    shallowRef
} from 'vue';
import GuildInfo from './GuildInfo.vue';

const { open } = usePoup();
const { copyToClipboard } = useClipboard();
const { officialProfile, hasGuild } = storeToRefs(useUserInfoStore());

const emit = defineEmits(['componentLoaded', 'openPopupMidair']);

const navigateToPage = inject('navigateToPage');
const setReturnable = inject('setReturnable');
const guildInfo = reactive({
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
    return guildInfo.is_leader || guildInfo.is_vice_leader;
});

const openGuildReportPopup = () => {
    open(GuildReportPopup);
};

const shareClubInvite = async () => {
    try {
        const res = await invitelink();
        const shareUrl = res.data.data.link;
        const shareTitle = '金銀島娛樂城'; // 分享標題
        const shareText = `快來看看 金銀島娛樂城！`; // 分享文字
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
        content: shallowRef(
            defineAsyncComponent(
                () => import('@/components/play-now/guild/GuildMemberList.vue')
            )
        ),
        title: guildInfo.is_leader
            ? ['最後登入', '今日', '昨日', '本周', '上週', '階級']
            : ['最後登入', '今日', '昨日', '本周', '上週']
    });
    setReturnable(true);
};

const openReviewList = () => {
    navigateToPage({
        content: shallowRef(
            defineAsyncComponent(
                () =>
                    import('@/components/play-now/guild/GuildJoinRequests.vue')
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
            Object.assign(guildInfo, data);
        }
    } catch (error) {
        console.error('Error:', error);
    }
};

const clubCodeInput = ref('');
const searchClubResult = ref(null);
const searchGuild = async () => {
    if (!clubCodeInput.value) {
        return;
    }
    showLoading();
    try {
        const resp = await getInfoSimple({
            code: clubCodeInput.value
        });

        const { code, data } = resp.data;
        if (code === constant.ResponseCode.Success) {
            searchClubResult.value = data;
        }

        clubCodeInput.value = '';
    } catch (error) {
        showReminder('找不到公會');
        console.error('API 錯誤:', error);
    } finally {
        hideLoading();
    }
};

const openDonate = () => {
    open(GuildDonatePopup, {
        cashbox: guildInfo.cahbox,
        onRefresh: async () => {
            await getInfo();
        }
    });
};

onMounted(async () => {
    await getInfo();
    emit('componentLoaded');
});
</script>

<template>
    <div class="px-6">
        <div v-if="!hasGuild">
            <template v-if="!searchClubResult">
                <div class="bg-white py-4 rounded-lg text-black">
                    尚未加入公會,請輸入公會邀請碼進行查詢
                </div>
                <div class="flex justify-center mb-6">
                    <div class="relative w-3/4">
                        <input
                            v-model.trim="clubCodeInput"
                            type="text"
                            placeholder="請輸入公會邀請碼"
                            class="h-12 w-full rounded-lg px-4"
                        />
                        <X
                            class="absolute right-2 text-white bg-[#6C727F] rounded-full cursor-pointer top-1/2 transform -translate-y-1/2"
                            @click="clubCodeInput = ''"
                        />
                    </div>
                </div>
                <div class="flex justify-center">
                    <GenericBtn
                        :btnFn="searchGuild"
                        size="small"
                        color="green"
                        :text="'查詢'"
                    />
                </div>
            </template>
            <template v-else>
                <GuildInfo :guildInfo="clubInfo" />
                <div class="mt-10">
                    <GenericBtn
                        :btnFn="searchGuild"
                        size="small"
                        color="green"
                        :text="'申請加入'"
                    />
                </div>
            </template>
        </div>
        <div v-else class="flex flex-col items-center gap-y-4">
            <GuildInfo :guildInfo="guildInfo">
                <template v-if="!isLeader" #inviteLink>
                    <button
                        v-if="!isLeader"
                        class="flex h-fit text-[#fbc232] btn-share py-2 px-2.5"
                        @click="shareClubInvite"
                    >
                        <Share2 />
                        <div class="text">產生邀請連結</div>
                    </button>
                </template>
                <template #inviteCode>
                    <div class="flex">
                        <span style="color: #fff8e2">公會邀請碼：</span>
                        <span class="text-[#fbc232]">{{ guildInfo.code }}</span>
                        <Files
                            class="ml-auto text-white cursor-pointer"
                            :size="20"
                            @click="copyToClipboard(guildInfo.code)"
                        />
                    </div>
                </template>
            </GuildInfo>

            <div
                class="w-full bg-white py-4 px-1 rounded-md flex justify-between items-center gap-4"
            >
                <p class="text-left text-sm">
                    {{ guildInfo.info }}
                </p>
                <GuildButton text="編輯" type="primary" />
            </div>
            <div class="w-full bg-white p-2 rounded-xl">
                <div class="flex justify-between items-center">
                    <div class="flex items-center gap-3">
                        <img
                            class="w-10"
                            src="@/assets/images/play-now/goldIcon.webp"
                            alt=""
                        />
                        <div class="flex flex-col items-start gap-y-2">
                            <p class="text-sm text-yellow-400">
                                公會金庫累積金幣
                            </p>
                            <p class="text-left text-lg text-black font-bold">
                                {{ formatWithCommas(guildInfo.cahbox, 2) }}
                            </p>
                        </div>
                    </div>
                    <div>
                        <div v-if="isLeader" class="flex flex-col gap-y-4">
                            <GuildButton text="存取" type="primary" />
                            <GuildButton text="分配" type="primary" />
                        </div>
                        <div v-else>
                            <GuildButton
                                text="捐獻"
                                type="primary"
                                @click="openDonate"
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div class="w-full text-black bg-white py-4 px-1 rounded-xl mb-5">
                <div class="flex justify-between">
                    <div class="font-bold">會長</div>
                    <div class="font-bold">{{ guildInfo.leader_name }}</div>
                </div>
                <div class="flex justify-between">
                    <div class="font-bold">副會長</div>
                    <div class="font-bold">
                        {{ guildInfo.vice_leader_name }}
                    </div>
                </div>
                <div class="flex justify-between">
                    <div class="font-bold">公會人數</div>
                    <div>
                        <span class="font-bold">
                            {{ guildInfo.member_count }}
                        </span>
                        /
                        <span class="font-bold">
                            {{ guildInfo.max_member_count }}
                        </span>
                    </div>
                </div>
            </div>
            <div
                class="flex flex-wrap justify-center items-center gap-4"
                :class="[isLeader ? 'flex-row' : 'flex-col']"
            >
                <GuildButton
                    text="會員列表"
                    type="primary"
                    size="md"
                    @click="openMemberList"
                />
                <template v-if="isLeader">
                    <GuildButton text="待審核列表" type="primary" size="md" />
                    <GuildButton text="輸贏報表" type="secondary" size="md" />
                    <GuildButton text="金庫紀錄" type="secondary" size="md" />
                </template>
                <template v-else>
                    <GuildButton
                        text="捐獻紀錄"
                        type="secondary"
                        size="md"
                        @click="openReviewList"
                    />
                </template>
            </div>
        </div>
    </div>
</template>

<style scoped>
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
    border-radius: 100%;
    flex-direction: row;
    border-radius: 28px;
    background-image: linear-gradient(90deg, #ad3757, #bd5079);
    white-space: nowrap;

    &::after {
        content: '';
        display: block;
        position: absolute;
        width: 98%;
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
