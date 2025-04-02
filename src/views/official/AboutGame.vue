<script setup>
import { getOfficialGameList } from '@/api/game';
import Tabs from '@/components/official/Tabs.vue';
import constant from '@/utils/constant';
import AOS from 'aos';
import { computed, nextTick, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
const route = useRoute();

const activeTab = ref(constant.GameTypeList[0]);
const allGameList = ref([]);

const gameList = computed(() => {
    if (activeTab.value.type === 0) {
        return allGameList.value;
    }

    return allGameList.value.filter(
        (game) => game.type === activeTab.value.type
    );
});

const scrollTo = () => {
    const selector = `#${route.query.link}`;

    nextTick(() => {
        const targetElement = document.querySelector(selector);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    });
};

const handleGameList = async () => {
    try {
        const params = {
            type: constant.GameType.All, // 預設類別: 全部
            page: 1,
            size: 100
        };
        const result = await getOfficialGameList(params);

        const { data } = result.data;
        allGameList.value = data;
    } catch (err) {
        console.error(err);
    }
};

onMounted(async () => {
    await handleGameList();
    AOS.init();

    setTimeout(() => {
        scrollTo();
    }, 300);
});
</script>

<template>
    <section
        class="w-full px-4 xl:w-2/3 h-full text-left pt-[200px] xl:pt-[400px]"
    >
        <div class="w-full flex mb-20">
            <div class="relative">
                <p
                    class="relative z-10 text-left text-6xl font-bold text-shadow-title after:absolute after:content-[''] after:w-20 after:h-2 after:bg-red-600 after:bottom-1 after:ml-4"
                >
                    精選遊戲
                </p>
                <span
                    class="z-0 absolute -top-20 lg:-top-28 lg:-bottom-8 left-0 text-transparent text-[72px] lg:text-[120px] text-stroke-title font-bold font-stretch-90"
                >
                    Features
                </span>
            </div>
        </div>

        <div
            data-aos="fade-up"
            data-aos-duration="1500"
            class="w-full flex flex-col lg:flex-row justify-between items-center py-6"
            id="tiger"
        >
            <div class="lg:w-3/5 flex flex-col gap-y-4 lg:pr-32">
                <h2
                    class="relative z-10 text-shadow-custom after:absolute after:contents-[''] after:w-0 after:h-0 after:border-t-[80px] after:border-l-[120px] after:border-transparent after:border-l-red-600 after:left-0 after:bottom-0 after:-z-10"
                >
                    老虎機
                </h2>
                <h6>輕鬆一拉，瞬間翻倍！挑戰您的極限運氣！</h6>
                <p class="text-lg font-bold text-shadow-title">
                    老虎機 (Slot Machine)
                    作為全球最受歡迎的博弈遊戲，以其簡單直觀的操作、豐富多變的玩法，成為玩家心中不可取代的經典。從視覺震撼的遊戲設計到千變萬化的主題風格，每一次旋轉都充滿無限驚喜！無論是在拉斯維加斯的賭場燈光下，還是在澳門的歡樂氛圍中，老虎機機台始終吸引無數玩家躍躍欲試，只為體驗那以小搏大、一轉翻身的極致快感！
                </p>
            </div>
            <div class="lg:w-2/5">
                <img src="@/assets/images/game/game_slot.webp" alt="" />
            </div>
        </div>

        <div
            data-aos="fade-up"
            data-aos-offset="500"
            data-aos-duration="1500"
            class="w-full flex flex-col lg:flex-row justify-between items-center py-6"
            id="fish"
        >
            <div class="order-2 lg:order-1 lg:w-2/5">
                <img src="@/assets/images/game/game_poker.webp" alt="" />
            </div>
            <div
                class="order-1 lg:order-2 lg:w-3/5 flex flex-col gap-y-4 lg:pl-32"
            >
                <h2
                    class="relative z-10 text-shadow-custom after:absolute after:contents-[''] after:w-0 after:h-0 after:border-t-[80px] after:border-l-[120px] after:border-transparent after:border-l-red-600 after:left-0 after:bottom-0 after:-z-10"
                >
                    捕魚機
                </h2>
                <h6>深海冒險，千倍爆金！瞄準射擊，滿載而歸！</h6>
                <p class="text-lg font-bold text-shadow-title">
                    捕魚機以其操作簡單、視覺震撼的海底世界，成為玩家們放鬆心情、挑戰技巧的最佳選擇！從五彩繽紛的魚群到霸氣的深海巨獸，每一發子彈都充滿驚喜與爆金機會！瞄準、射擊、捕獲，讓您在輕鬆愉快的遊戲節奏中，挑戰千倍獎勵，收穫滿滿成就感，感受深海捕魚的無限樂趣！
                </p>
            </div>
        </div>

        <div
            data-aos="fade-up"
            data-aos-offset="500"
            data-aos-duration="1500"
            class="w-full flex flex-col lg:flex-row justify-between items-center py-6 gap-y-4"
            id="board"
        >
            <div class="order-1 lg:w-3/5 flex flex-col gap-y-4 lg:pr-32">
                <h2
                    class="relative z-10 text-shadow-custom after:absolute after:contents-[''] after:w-0 after:h-0 after:border-t-[80px] after:border-l-[120px] after:border-transparent after:border-l-red-600 after:left-0 after:bottom-0 after:-z-10"
                >
                    棋牌
                </h2>
                <h6>智慧對決，勝者為王！拼牌技，爭榮耀！</h6>
                <p class="text-lg font-bold text-shadow-title">
                    棋牌遊戲是高手們一較高下的舞台，結合策略、技巧與運氣，讓每一局都充滿挑戰與刺激！從經典的撲克對戰到競技牌桌，每一次出牌都是智慧的較量，每一場勝利都是榮譽的象徵！無論您是老玩家還是新手，都能在這裡找到屬於自己的榮耀時刻，用牌技贏得掌聲與豐厚獎勵！
                </p>
            </div>
            <div class="order-2 lg:order-1 lg:w-2/5">
                <img src="@/assets/images/game/game_card.webp" alt="" />
            </div>
        </div>

        <div
            data-aos="fade-up"
            data-aos-offset="500"
            data-aos-duration="1500"
            class="w-full flex flex-col lg:flex-row justify-between items-center py-6 gap-y-4"
            id="casual"
        >
            <div class="order-2 lg:order-1 lg:w-2/5">
                <img src="@/assets/images/game/game_mahjong.webp" alt="" />
            </div>
            <div class="order-1 lg:w-3/5 flex flex-col gap-y-4 lg:pl-32">
                <h2
                    class="relative z-10 text-shadow-custom after:absolute after:contents-[''] after:w-0 after:h-0 after:border-t-[80px] after:border-l-[120px] after:border-transparent after:border-l-red-600 after:left-0 after:bottom-0 after:-z-10"
                >
                    休閒益智
                </h2>
                <h6>輕鬆玩樂，快意人生！放鬆一下，輕鬆致勝！</h6>
                <p class="text-lg font-bold text-shadow-title">
                    休閒益智遊戲是繁忙生活中的一抹輕鬆綠洲，簡單易上手的玩法搭配清新的視覺設計，讓您在閒暇時光中放鬆心情，舒壓解悶。從經典麻將到趣味消除，各式輕鬆有趣的玩法滿足您的休閒需求，隨時隨地開局一玩，體驗輕鬆致勝的樂趣，讓快樂無所不在！
                </p>
            </div>
        </div>
        <section
            data-aos="fade-up"
            data-aos-delay="50"
            data-aos-duration="2000"
        >
            <Tabs :tab-list="constant.GameTypeList" v-model="activeTab" />
            <hr class="border-softGreen" />
            <div class="flex justify-center w-full">
                <ul class="flex flex-wrap gap-2 py-10">
                    <li
                        data-aos="fade-left"
                        data-aos-delay="50"
                        data-aos-duration="1000"
                        v-for="game in gameList"
                        :key="game.id"
                        class="relative"
                    >
                        <img
                            class="w-36 h-36 rounded-2xl hover:drop-shadow-xl"
                            loading="lazy"
                            :src="game.image"
                            :alt="game.name"
                        />
                        <img
                            v-if="game.is_free"
                            src="@/assets/images/play-now/experience.webp"
                            alt=""
                            class="absolute top-0 left-0"
                        />
                    </li>
                </ul>
            </div>
        </section>
    </section>
</template>

<style scoped>
.deco-en {
    /* position: absolute; */
    /* left: 0;
    bottom: 10%; */
    z-index: -1;
    font-size: 120px;
    font-weight: 800;
    font-stretch: 90%;
    -webkit-text-stroke: 1.6px #fbc323;
    -webkit-text-fill-color: transparent;
}

.title:after {
    content: '';
    width: 88px;
    height: 4px;
    background-color: #fbc323;
    display: inline-block;
    margin-left: 16px;
}

.sub-title:before {
    content: '';
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 72px 0 0 120px;
    border-color: transparent transparent transparent #fbc323;
    left: 0;
    bottom: 0;
    z-index: -1;
    position: absolute;
}
</style>
