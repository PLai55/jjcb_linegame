<script setup>
import { onMounted } from 'vue';
import { Share2 } from 'lucide-vue-next';
import { useNickname } from '@/vue-hooks/useNickname';
import { useAvatar } from '@/vue-hooks/useAvatar';
import { useLoading } from '@/vue-hooks/useLoading';

const emit = defineEmits(['componentLoaded']);
const { isLoaded } = useLoading('personInfo', emit);

// 顯示暱稱 & 頭像
const { nickname } = useNickname();
const { avatar } = useAvatar();

// 顯示註冊時間

onMounted(() => {
    emit('componentLoaded');
});
</script>

<template>
    <div class="person-info-block">
        <div class="user-box">
            <div class="user-img">
                <img :src="avatar" alt="" />
            </div>
            <div class="name-box-wrapper">
                <div class="name-box">
                    <div>
                        <p>暱稱</p>
                        <div class="user-name font-stretch-90">
                            {{ nickname }}
                        </div>
                    </div>
                    <div class="btn-share hover: cursor-pointer">
                        <div class="text">
                            <div class="icon-share">
                                <Share2 />
                            </div>
                        </div>
                    </div>
                </div>
                <div class="login-log">
                    <p>最後登入 2024/05/18 12:00:00</p>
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
    margin-bottom: 16px;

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
            border: 4px solid #f4b63f;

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
                    font-size: 12px;
                    color: #f4b63f;
                }

                .user-name {
                    font-size: 19px;
                    font-weight: 800;
                    display: flex;
                    justify-content: flex-start;
                    align-items: center;
                    flex-direction: row;
                    color: #452201;
                    text-shadow: 1px 1px 0 #fff8e4;
                }

                .btn-share {
                    width: 40px;
                    height: 40px;
                    border-radius: 100%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    flex-direction: row;
                    background-color: #fafafa;
                    box-shadow: 0 8px 16px 0 rgba(69, 34, 1, 0.32);
                    padding: 4px;
                    border-radius: 28px;
                    margin-left: 16px;

                    .text {
                        width: 100%;
                        height: 100%;
                        background-image: linear-gradient(
                            121deg,
                            #fbc323,
                            #fb8d23
                        );
                        box-shadow:
                            0 8px 16px 0 rgba(251, 141, 35, 0.48),
                            inset -2px -4px 2px 0 rgba(251, 195, 35, 0.72),
                            inset 0 2px 1px 0 rgba(255, 253, 247, 0.32);
                        color: #452201;
                        text-shadow: 1px 1px 0 #fff8e4;
                        border-radius: 100px;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        flex-direction: row;
                    }
                }
            }

            .login-log {
                font-size: 12px;
                color: gray;
                margin-top: 8px;
            }
        }
    }
}
</style>
