<script setup>
import { defineAsyncComponent, onMounted, ref, computed } from 'vue';
import { Share2, Files, Info } from 'lucide-vue-next';
import { useNickname } from '@/vue-hooks/useNickname';
import { useAvatar } from '@/vue-hooks/useAvatar';
import { useLoading } from '@/vue-hooks/useLoading';
import ContributionInfo from './ContributionInfo.vue';
import { memberMe } from '@/api/member/memberMe';
import { useAuthStore } from '@/stores/useAuthStore';

const emit = defineEmits(['componentLoaded', 'openPopupMidair']);

const { isLoaded } = useLoading('personInfo', emit);

const authStore = useAuthStore();
const token = authStore.token;

// 顯示暱稱 & 頭像
const { nickname } = useNickname();
const { avatar } = useAvatar();

// 顯示ID、貢獻度及VIP等級
const uid = ref('');
const contribution = ref(0);
const vipLevel = ref('');

const getMyInfo = async () => {
    try {
        const response = await memberMe(token);
        console.log('memberMe API Response:', response);

        if (response.status === 'ok') {
            nickname.value = response.data.name;
            if (response.data.name === '') {
                nickname.value = '我沒暱稱';
            }
            // avatar.value = response.data.avatar;
            uid.value = response.data.id.toString();
            console.log('我的 UID:', uid.value);
            contribution.value = response.data.activityValue;
            vipLevel.value = response.data.viplevel.toString();
        }
    } catch (error) {
        console.error('Fetching API Error:', error);
    }
};

const handleShare = async () => {
    const shareUrl = window.location.href; // 目前網頁網址
    const shareTitle = `${nickname.value} 的個人頁面`; // 分享標題
    const shareText = `快來看看 ${nickname.value} 的個人頁面！`; // 分享文字

    // 檢查是否支援 Web Share API
    if (navigator.share) {
        try {
            await navigator.share({
                title: shareTitle,
                text: shareText,
                url: shareUrl
            });
            console.log('分享成功');
        } catch (error) {
            console.log('分享取消或失敗:', error);
            // 如果用戶取消分享或失敗，轉為使用 LINE 分享
            openLineShare();
        }
    } else {
        // 如果不支援 Web Share API，直接使用 LINE 分享
        openLineShare();
    }
};

const openLineShare = () => {
    const shareUrl = window.location.href;
    const shareText = `${nickname.value} 的個人頁面`;
    const lineShareUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
    window.open(lineShareUrl, '_blank', 'width=600,height=500');
};

const copyUid = () => {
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

    const textToCopy = uid.value;

    if (navigator.clipboard) {
        navigator.clipboard
            .writeText(textToCopy)
            .then(() => {
                console.log('複製成功');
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
            console.log('複製成功');
            showCopyAlert();
        } catch (err) {
            console.error('複製失敗:', err);
        } finally {
            document.body.removeChild(textarea);
        }
    }
};

const changeAvatar = () => {
    console.log('Change Avatar');
    emit(
        'openPopupMidair',
        '選擇頭像',
        defineAsyncComponent(() => import('./changeAvatar.vue'))
    );
};

onMounted(async () => {
    emit('componentLoaded');

    await getMyInfo();
});
</script>

<template>
    <div class="person-info-block">
        <div class="user-box">
            <div class="user-img relative">
                <img :src="avatar" alt="" />
                <div
                    class="change-img w-[30px] h-[30px] absolute right-0 bottom-0 cursor-pointer"
                    @click="changeAvatar"
                ></div>
            </div>
            <div class="name-box-wrapper">
                <div class="name-box">
                    <div class="">
                        <p>暱稱</p>
                        <div class="user-name font-stretch-90">
                            {{ nickname }}
                            <button
                                class="user-level h-[18px] text-[#452201] text-[12px] font-extrabold pt-0 px-[8px] rounded-[4px] ml-2"
                                :onclick="
                                    () => {
                                        console.log('VIP Level:', vipLevel);
                                        emit(
                                            'openPopupMidair',
                                            'VIP',
                                            defineAsyncComponent(
                                                () =>
                                                    import('../../VipInfo.vue')
                                            )
                                        );
                                    }
                                "
                            >
                                VIP{{ vipLevel }}
                            </button>
                        </div>
                    </div>
                    <div
                        class="btn-share hover: cursor-pointer"
                        @click="handleShare"
                    >
                        <div class="text">
                            <div class="icon-share">
                                <Share2 class="w-[18px]" />
                            </div>
                            分享
                        </div>
                    </div>
                </div>
                <div class="text-[#FFFFFF] font-light text-[13px]">
                    UID: {{ uid }}
                    <Files class="inline cursor-pointer" @click="copyUid" />
                </div>
                <div class="text-[#FFFFFF] font-light text-[13px]">
                    貢獻度: {{ contribution }}
                    <button
                        @click="
                            () => {
                                emit(
                                    'openPopupMidair',
                                    '貢獻度說明',
                                    defineAsyncComponent(
                                        () => import('./ContributionInfo.vue')
                                    )
                                );
                            }
                        "
                    >
                        <Info
                            class="inline w-4 ml-1"
                            stroke="#eeb931"
                            stroke-width="3"
                        />
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.person-info-block {
    display: flex;
    justify-content: space-between;
    align-items: center;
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
        width: 100%;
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
                    background-image: url('@/assets/images/play-now/icon-photo.png');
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
                    font-size: 19px;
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

                .btn-share {
                    position: relative;
                    padding: 8px;
                    padding-left: 12px;
                    padding-right: 12px;
                    border-radius: 100%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    flex-direction: row;
                    border-radius: 28px;
                    margin-left: 16px;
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
            }
        }
    }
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
