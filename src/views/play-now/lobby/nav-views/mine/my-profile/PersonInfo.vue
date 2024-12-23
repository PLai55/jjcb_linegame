<script setup>
import { onMounted, ref } from 'vue';
import { Share2, Files, Info } from 'lucide-vue-next';
import { useNickname } from '@/vue-hooks/useNickname';
import { useAvatar } from '@/vue-hooks/useAvatar';
import { useLoading } from '@/vue-hooks/useLoading';
import PhotoImg from '@/assets/images/play-now/icon-photo.png';

const emit = defineEmits(['componentLoaded']);
const { isLoaded } = useLoading('personInfo', emit);

// 顯示暱稱 & 頭像
const { nickname } = useNickname();
const { avatar } = useAvatar();

// 顯示ID、貢獻度及VIP等級
const uid = ref(526838495);
const contribution = ref(80);
const vipLevel = ref(0);

// 顯示註冊時間

onMounted(() => {
    emit('componentLoaded');
});
</script>

<template>
    <div class="person-info-block">
        <div class="user-box">
            <div class="user-img relative">
                <img :src="avatar" alt="" />
                <div
                    class="change-img w-[30px] h-[30px] absolute right-0 bottom-0"
                ></div>
            </div>
            <div class="name-box-wrapper">
                <div class="name-box">
                    <div class="">
                        <p>暱稱</p>
                        <div class="user-name font-stretch-90">
                            {{ nickname }}
                            <span
                                class="user-level h-[18px] text-[#452201] text-[12px] font-extrabold pt-0 px-[8px] rounded-[4px] ml-2"
                            >
                                VIP{{ vipLevel }}
                            </span>
                        </div>
                    </div>
                    <div class="btn-share hover: cursor-pointer">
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
                    <Files class="inline" />
                </div>
                <div class="text-[#FFFFFF] font-light text-[13px]">
                    貢獻度: {{ contribution }}
                    <Info
                        class="inline w-4 ml-1"
                        stroke="#eeb931"
                        stroke-width="3"
                    />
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
</style>
