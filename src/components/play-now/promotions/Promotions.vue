<script setup>
import { list } from '@/api/announcement';
import { eventList } from '@/api/event';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import constant from '@/utils/constant';
import { onMounted, ref, watch } from 'vue';

// const announcements = [
//     {
//         title: '例行維護時間公告',
//         context:
//             '金金財寶娛樂城例行維護時間： <br> 每週二：10:00 ~ 12:00 (UTC+8) <br>如有異動都會在官方LINE@ 中公佈最新消息唷！ <br>遊戲中有任何問題或是建議，請聯繫金金財寶娛樂城LINE官方：@9453VIP<br>金金財寶娛樂城，為您打造最頂級的極致娛樂體驗！'
//     }
// ];

const emit = defineEmits(['openPopupMidair']);

const props = defineProps({ activeTabProp: Number, openPopupMidair: Function });

const activeTab = ref(props.activeTabProp);

const announcementsList = ref([]);
const promotionsList = ref([]);
const selectedMenu = ref(0);
const selectMenu = (index) => {
    selectedMenu.value = index;
};
const handleClick = (item) => {
    if (item.event_link) {
        window.open(item.event_link, '_blank');
    }
};

const eventTab = 0;
watch(
    () => props.activeTabProp,
    async (newVal) => {
        if (newVal === eventTab) {
            await getEventList();
        } else {
            await getAnnouncementList();
        }

        activeTab.value = newVal;
    }
);
async function getEventList() {
    showLoading();
    try {
        const result = await eventList();

        const { code, data } = result.data;
        if (code === constant.ResponseCode.Success) {
            const list = data
                ?.reduce((acc, cur) => {
                    if (cur.event_pic !== '') {
                        acc.push(cur);
                    }
                    return acc;
                }, [])
                .sort((a, b) => a.sid - b.sid);

            promotionsList.value = list;
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
}

async function getAnnouncementList() {
    try {
        const result = await list();

        const { code, data } = result.data;
        if (code === constant.ResponseCode.Success) {
            announcementsList.value = data;
        }
    } catch (err) {
        console.error(err);
    }
}

onMounted(async () => {
    await getAnnouncementList();
    await getEventList();
});
</script>

<template>
    <!-- 活動 -->
    <div class="max-w-[430px] w-full h-full content-wrapper mx-auto">
        <div
            v-if="activeTab === 0"
            class="promotions content overflow-y-auto max-h-[70vh]"
        >
            <ul class="promotions-list">
                <li
                    class="card"
                    v-for="(item, index) in promotionsList"
                    :key="`promotionIndex__${index}`"
                >
                    <div @click="handleClick(item)">
                        <img
                            class="rounded-[8px]"
                            :src="item.event_pic"
                            :alt="item.name"
                            @error="$event.target.style.display = 'none'"
                        />
                        <a
                            :href="item.event_link"
                            target="_blank"
                            class="hidden"
                        />
                    </div>
                </li>
            </ul>
        </div>

        <!-- 公告 -->
        <div
            v-if="activeTab === 1"
            class="flex flex-row items-center justify-between bulletin content"
        >
            <div class="menu-left w-[35%]">
                <div
                    v-for="(item, index) in announcementsList"
                    :key="index"
                    :class="{ active: index === selectedMenu }"
                    @click="selectMenu(index)"
                >
                    <div
                        class="text text-[15px]"
                        :class="{
                            ' text-black font-semibold': index === selectedMenu
                        }"
                    >
                        {{ item.title }}
                    </div>
                </div>
            </div>
            <div
                class="flex-1 text-[#7D523D] text-left overflow-y-auto h-full px-1 min-[500px]:px-0"
                v-if="
                    announcementsList.length && announcementsList[selectedMenu]
                "
            >
                <div
                    class="text"
                    v-html="announcementsList[selectedMenu]?.content"
                ></div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.promotions {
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
.content-wrapper {
    padding-left: 16px;
    padding-right: 16px;

    .promotions-list {
        margin: 0 auto;
        width: 100%;
        padding: 0 5%;

        .card {
            min-width: 250px;
            display: flex;
            align-items: center;
            justify-content: center;

            border-radius: 12px;
            overflow: hidden;
            margin-bottom: 16px;
            position: relative;

            .promotion-text {
                position: absolute;
                bottom: 0;
                left: 0;
                width: 100%;
                display: flex;
                flex-direction: column;
                padding-left: 7px;
                z-index: 1;

                .title {
                    color: #ffffff;
                    font-size: 18px;
                    font-weight: 800;
                    text-align: left;
                    line-height: 1;
                    margin: 0;
                    bottom: 0;
                    left: 0;
                }

                .time {
                    font-size: 12px;
                    line-height: 1;
                    font-weight: 400;
                    color: #f4b63f;
                    text-align: left;
                    bottom: 0;
                    left: 0;
                }
            }

            .img-wrapper {
                width: 100%;
                height: auto;
                max-width: 468px;
                max-height: 234px;
                background-size: cover;
                background-position: center;
                background-repeat: no-repeat;
                position: relative;

                .mask {
                    content: '';
                    width: 100%;
                    height: 100%;
                    background-image: linear-gradient(
                        rgba(0, 0, 0, 0) 70%,
                        #000000 100%
                    );
                    background-size: 100% 100%;
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    z-index: 0;
                }

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
            }
        }
    }

    .bulletin {
        .menu-left {
            width: 40%;
            margin-top: 30px;
            height: 100%;
            font-size: 12px;
            color: #ffffff;
            line-height: 18px;
            overflow-y: auto;

            div {
                min-height: 48px;
                display: flex;
                justify-content: center;
                align-items: center;
                flex-direction: row;
            }

            .active {
                color: #ffffff;
                font-weight: 400;
            }
        }

        .content-right {
            padding: 16px 16px 48px 16px;
            overflow-y: auto;
            text-align: left;

            .text {
                color: #000;
                font-size: 20px;
            }
        }
    }

    :deep(h5) {
        font-size: 16px !important;
        font-weight: normal;
        margin-top: 0px;
        margin-bottom: 0px;
    }

    :deep(p) {
        font-size: 13px;
        margin-bottom: 4px;
        min-height: 4px;
        word-break: break-word;
    }
}
</style>
