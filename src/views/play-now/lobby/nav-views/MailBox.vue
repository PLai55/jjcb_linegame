<script setup>
import { ref } from 'vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn';
import { Pencil } from 'lucide-vue-next';

const selectedTab = ref('inbox');

const selectTab = (tab) => {
    selectedTab.value = tab;
};
</script>

<template>
    <div class="max-w-[430px] w-full h-full content-wrapper">
        <div class="content">
            <div class="category-tabs backdrop-blur-[2px]">
                <div
                    :class="{ active: selectedTab === 'sent' }"
                    @click="selectTab('sent')"
                >
                    寄件匣
                </div>
                <div
                    :class="{ active: selectedTab === 'inbox' }"
                    @click="selectTab('inbox')"
                >
                    收件匣
                </div>
            </div>

            <div class="tab-content">
                <div v-if="selectedTab === 'sent'" class="empty">
                    <div class="img-box"></div>
                    <p>尚未有任何信件</p>
                </div>
                <div v-if="selectedTab === 'inbox'" class="empty">
                    <div class="img-box"></div>
                    <p>尚未有任何信件</p>
                </div>
            </div>

            <div class="current-box">
                <div class="btn-delete" style="visibility: hidden"></div>
                <GenericBtn
                    :size="`mini`"
                    :text="`寫信`"
                    :color="`green`"
                    :icon="Pencil"
                />
            </div>
        </div>
    </div>
</template>

<style scoped>
.content-wrapper {
    width: 100%;
    height: 100%;
    position: relative;
    padding: 24px 0 32px 0;

    .content {
        width: 100%;
        height: 100%;

        .category-tabs {
            height: 40px;
            padding: 4px;
            margin: 0 auto;
            box-shadow:
                3px 8px 16px 0 rgba(255, 248, 228, 0.16),
                1px 1px 2px 0 rgba(255, 248, 228, 0.32),
                inset 1px 2px 4px 0 rgba(69, 34, 1, 0.24);
            background-color: rgba(69, 34, 1, 0.2);
            border-radius: 100px;
            display: flex;
            justify-content: flex-start;
            align-items: center;
            flex-direction: row;
            overflow-x: auto;
            overflow-y: hidden;

            width: 50%;
            position: absolute;
            top: 24px;
            left: 50%;
            transform: translate(-50%, 0);

            div {
                flex: 1 1;
                height: 32px;
                display: flex;
                justify-content: center;
                align-items: center;
                flex-direction: row;
                padding: 4px 8px;
                margin: 0 2px;
                color: #452201;
                font-size: 14px;
                font-weight: 800;
                font-stretch: 90%;
                white-space: nowrap;
            }

            div.active {
                box-shadow:
                    0 8px 16px 0 rgba(51, 89, 242, 0.48),
                    inset -2px -4px 2px 0 rgba(35, 163, 251, 0.72),
                    inset 0 2px 0 0 rgba(255, 253, 247, 0.32);
                background-image: linear-gradient(115deg, #61a2ff, #0033ff);
                border-radius: 100px;
                text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
                color: #fff8e4;
            }
        }

        .tab-content {
            margin: 48px auto 0 auto;
            min-width: 200px;
            height: auto;
            padding: 16px 0;

            .empty {
                .img-box {
                    width: 120px;
                    height: 120px;
                    margin: 16px auto;
                    background-image: url('@/assets/images/play-now/icon-empty.png');
                    background-size: contain;
                    background-repeat: no-repeat;
                    background-position: center;
                }

                p {
                    color: #452201;
                    text-shadow: 1px 1px 0 #fff8e4;
                    font-size: 14px;
                    margin: 16px 0;
                    text-align: center !important;
                }
            }
        }

        .current-box {
            height: 120px;
            padding: 12px 16px 0 16px;
            background-image: linear-gradient(135deg, #fafafa, #e9f0f4);
            box-shadow:
                0 8px 16px 0 rgba(69, 34, 1, 0.32),
                inset -2px -4px 2px 0 rgba(127, 63, 2, 0.16),
                inset 0 2px 1px 0 #fafafa;
            text-shadow: 1px 1px 0 #fff8e4;
            color: #452201;
            border-radius: 24px 24px 0 0;
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            flex-direction: row;
            position: fixed;
            bottom: 0;
            left: -8px;
            right: -8px;
            z-index: 10;

            .btn-delete {
                width: 100px;
                height: 40px;
                display: flex;
                justify-content: center;
                align-items: center;
                flex-direction: row;
                background-image: linear-gradient(135deg, #fafafa, #e9f0f4);
                box-shadow:
                    0 8px 16px 0 rgba(69, 34, 1, 0.32),
                    inset -2px -4px 2px 0 rgba(127, 63, 2, 0.16),
                    inset 0 2px 1px 0 #fafafa;
                text-shadow: 1px 1px 0 #fff8e4;
                color: #452201;
                border-radius: 100px;
            }

            .btn-newmail {
                min-width: 100px;
                height: 40px;
                display: flex;
                justify-content: center;
                align-items: center;
                flex-direction: row;
                display: flex;
                justify-content: center;
                align-items: center;
                flex-direction: row;
                background-color: #fafafa;
                box-shadow: 0 8px 16px 0 rgba(127, 63, 2, 0.32);
                padding: 4px;
                border-radius: 28px;
                text-shadow: 1px 1px 0 rgba(69, 34, 1, 0.48);
                font-size: 14px;
                font-weight: 800;
                font-stretch: 90%;

                .text {
                    width: 100%;
                    height: 100%;
                    background-image: linear-gradient(110deg, #00dda4, #03a57b);
                    box-shadow:
                        0 8px 16px 0 rgba(3, 165, 123, 0.48),
                        inset -2px -4px 2px 0 rgba(0, 221, 164, 0.72),
                        inset 0 2px 1px 0 rgba(255, 253, 247, 0.48);
                    border-radius: 24px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    flex-direction: row;
                    color: #fff8e4;
                    text-shadow: 1px;
                }
            }
        }
    }
}
</style>
