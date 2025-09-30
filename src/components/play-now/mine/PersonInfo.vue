<script setup>
import NumberCounter from '@/components/data-entry/NumberCounter.vue';
import EditNickNamePopup from '@/components/play-now/popup/EditNickNamePopup.vue';
import { useDynamicPopup } from '@/composables/useDynamicPopup';
import { useAvatarStore } from '@/stores/useAvatarStore';
import { useThirdPartyLogin } from '@/composables/useThirdPartyLogin';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { Files, RefreshCcw, Share2, SquarePen } from 'lucide-vue-next';
import { storeToRefs } from 'pinia';
import { defineAsyncComponent, onMounted, ref } from 'vue';
import userAvatarFrame from '@/assets/images/play-now/user-avatar-frame.png';
import BindingInviteCode from '../popup/BindingInviteCode.vue';
import {
    alertSound,
    isSoundsOpen,
    normalBtnSound,
    setSound
} from '@/utils/soundsManager';

const emit = defineEmits(['componentLoaded', 'openPopupMidair']);
const { handleUserProfile } = useThirdPartyLogin();
const { openPopup } = useDynamicPopup();
const { updateCoin } = useUserInfoStore();
const { officialProfile } = storeToRefs(useUserInfoStore());
const { getAvatar } = useAvatarStore();
// 顯示ID及VIP等級
const handleShare = async () => {
    setSound(normalBtnSound, isSoundsOpen);
    const shareUrl = import.meta.env.VITE_LINE_REDIRECT_FOR_PLAY_URI; // 目前網頁網址
    const shareTitle = '金金財寶娛樂城'; // 分享標題
    const shareText = `快來看看 金金財寶娛樂城！`; // 分享文字

    // 檢查是否支援 Web Share API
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

const updateUserInfo = async () => {
    const token = sessionStorage.getItem('token');
    if (token) {
        const parseToken = JSON.parse(token);
        await handleUserProfile(parseToken);
    }
};

const handleModifyNickName = () => {
    openPopup(EditNickNamePopup, {
        onModifiedNickname: async () => {
            try {
                await updateUserInfo();
            } catch (err) {
                console.error(err);
            }
        }
    });
};

const handleInviteCodeBinding = () => {
    openPopup(BindingInviteCode, {
        onBoundInviteCode: async () => {
            try {
                await updateUserInfo();
            } catch (err) {
                console.error(err);
            }
        }
    });
};

const copyString = (copevalue) => {
    const showCopyAlert = () => {
        const alert = document.createElement('div');
        alert.className = 'copy-alert';
        alert.textContent = '複製成功';
        alert.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 10px 20px;
      border-radius: 4px;
      z-index: 9999;
    `;

        document.body.appendChild(alert);

        setTimeout(() => {
            alert.remove();
        }, 1500);
    };

    const textToCopy = copevalue;

    if (navigator.clipboard) {
        navigator.clipboard
            .writeText(textToCopy)
            .then(() => {
                showCopyAlert();
            })
            .catch((err) => {
                console.error('複製失敗:', err);
            });
    } else {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();

        try {
            document.execCommand('copy');
            showCopyAlert();
        } catch (err) {
            console.error('複製失敗:', err);
        } finally {
            document.body.removeChild(textarea);
        }
    }
};

const getMyMoney = async () => {
    setSound(alertSound, isSoundsOpen);
    try {
        const refreshIcon = document.querySelector('.refresh svg');
        if (refreshIcon) {
            refreshIcon.classList.add('rotate-animation');
            officialProfile.value.amountPay = 0;
        }

        await updateCoin();
        setTimeout(() => {
            if (refreshIcon) {
                refreshIcon.classList.remove('rotate-animation');
            }
        }, 1000);
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

onMounted(async () => {
    emit('componentLoaded');
});
</script>

<template>
    <div class="person-info-block">
        <div class="user-box flex-1 pt-4">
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
                <img
                    class="avatarFrame"
                    :src="userAvatarFrame"
                    alt="頭像外框"
                />
            </div>
            <div class="name-box-wrapper flex flex-col gap-y-1">
                <!--暱稱-->
                <div class="name-box">
                    <div class="w-full flex flex-col gap-y-1">
                        <div class="flex items-center justify-between w-full">
                            <button
                                class="user-level h-[24px] text-[#452201] text-sm font-extrabold pt-0 px-[8px] rounded-[4px]"
                                :onclick="
                                    () => {
                                        setSound(normalBtnSound, isSoundsOpen);
                                        emit(
                                            'openPopupMidair',
                                            'VIP',
                                            defineAsyncComponent(
                                                () =>
                                                    import(
                                                        '@/components/play-now/vip/VipInfo.vue'
                                                    )
                                            )
                                        );
                                    }
                                "
                            >
                                VIP{{ officialProfile.vip }}
                            </button>
                            <div
                                class="flex h-fit btn-share px-1 py-2 ml-2 cursor-pointer"
                                @click="handleShare"
                            >
                                <div class="text flex gap-1">
                                    <Share2 stroke="#fff" :size="18" />
                                    分享
                                </div>
                            </div>
                        </div>
                        <div
                            class="text-[#666666] flex font-stretch-90 w-full font-normal"
                        >
                            {{ officialProfile.nickName }}
                            <div class="flex items-center gap-x-2 ml-auto">
                                <Files
                                    class="inline cursor-pointer"
                                    stroke="#C17700"
                                    :size="20"
                                    @click="
                                        copyString(officialProfile.nickName)
                                    "
                                />
                                <SquarePen
                                    v-if="officialProfile.modifyCount === 0"
                                    :size="20"
                                    class="cursor-pointer"
                                    stroke="#C17700"
                                    @click="handleModifyNickName"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div
                    class="text-[#666666] flex items-center text-sm font-normal gap-x-2"
                >
                    UID:
                    <span>
                        {{ officialProfile.seqUserId }}
                    </span>
                    <Files
                        class="inline cursor-pointer ml-auto"
                        :size="20"
                        stroke="#C17700"
                        @click="copyString(officialProfile.seqUserId)"
                    />
                </div>
                <!--邀請碼-->
                <div
                    class="text-[#666666] font-normal text-sm flex items-center gap-x-2 justify-between"
                >
                    邀請碼:
                    <span>
                        {{ officialProfile.inviteCode }}
                    </span>
                    <Files
                        class="inline cursor-pointer ml-auto"
                        :size="20"
                        stroke="#C17700"
                        @click="copyString(officialProfile.inviteCode)"
                    />
                </div>
                <!-- 綁定邀請碼 -->
                <div
                    class="text-[#666666] font-normal text-sm flex justify-between gap-x-2 items-center"
                >
                    推薦邀請碼:
                    <span>
                        {{
                            officialProfile.bindInviteCode
                                ? officialProfile.bindInviteCode
                                : `(尚未綁定邀請碼)`
                        }}
                    </span>

                    <SquarePen
                        v-if="!officialProfile.bindInviteCode"
                        :size="20"
                        class="inline cursor-pointer ml-auto"
                        stroke="#C17700"
                        @click="handleInviteCodeBinding"
                    />
                    <Files
                        v-else
                        class="inline cursor-pointer ml-auto"
                        :size="20"
                        stroke="#C17700"
                        @click="copyString(officialProfile.bindInviteCode)"
                    />
                </div>
            </div>
        </div>
    </div>
    <div class="account-info-box">
        <div class="info-header">
            <div>寶幣</div>
        </div>
        <div class="info-content">
            <div class="my-money font-stretch-90">
                <NumberCounter :end="officialProfile.amountPay" />
                <div class="refresh cursor-pointer" @click="getMyMoney">
                    <RefreshCcw />
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.person-info-block {
    display: flex;
    justify-content: space-between;
    /* align-items: center; */
    flex-direction: row;
    position: relative;
    padding-bottom: 30px;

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
            position: relative;
            .avatarFrame {
                position: absolute;
                width: 100%;
                height: 100%;
                top: 0;
                left: 0;
            }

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
    border-radius: 8px;
    padding: 5px 10px;
    background-image: linear-gradient(to bottom, #de853c, #982300);
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
    white-space: nowrap;

    .text {
        width: 100%;
        height: 100%;
        color: #fff;
        font-size: 14px;
        font-weight: 600;
        border-radius: 100px;
        display: flex;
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
        color: #873d00;
        font-weight: 500;
        font-size: 18px;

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
        padding-bottom: 10px;

        .my-money {
            /* width: calc((100% - 24px) / 2); */
            width: 100%;
            color: #c17700;
            font-size: 30px;
            font-weight: 900;
            font-style: bold;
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
                padding-bottom: 10px;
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
