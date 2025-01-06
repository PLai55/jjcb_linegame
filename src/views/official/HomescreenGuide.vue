<script setup>
import Tabs from '@/components/visuals/Tabs.vue';
import DividerMini from '@/components/visuals/DividerMini';
import AOS from 'aos';
import { onMounted, ref } from 'vue';

const guideList = [
    {
        type: 0,
        label: '捷徑教學'
    },
    {
        type: 1,
        label: '阻擋視窗教學'
    },
    {
        type: 2,
        label: '訂閱通知教學'
    }
];

const systemList = [
    {
        type: 0,
        label: 'iOS'
    },
    {
        type: 1,
        label: 'Android'
    }
];
const activeGuideTab = ref(guideList[0]);
const activeTab = ref(systemList[0]);

onMounted(() => {
    AOS.init();
});
</script>

<template>
    <section class="w-full pt-[200px]">
        <section class="w-2/3 mx-auto">
            <ul
                class="w-1/4 fixed z-10 translate-x-[85%] -translate-y-full flex justify-around mx-auto bg-deepPurple py-2 rounded-full backdrop-blur-3xl"
            >
                <li
                    v-for="(guide, index) in guideList"
                    :key="`guide__${index}`"
                    class="flex items-center"
                >
                    <button
                        class="text-gray-300 text-sm font-extrabold font-stretch-90 px-6 py-3 rounded-full"
                        @click="activeGuideTab = guide"
                        :class="{
                            'text-cream text-base bg-neonGlow shadow-neonGlow text-shadow-subtle font-bold':
                                activeGuideTab.type === guide.type
                        }"
                    >
                        {{ guide.label }}
                    </button>
                </li>
            </ul>
            <div data-aos="fade-up" data-aos-duration="1500">
                <h1 class="title">建立捷徑教學</h1>
                <DividerMini />
                <div class="w-1/3 flex justify-center mx-auto">
                    <Tabs :tab-list="systemList" v-model="activeTab" />
                </div>
                <hr class="border-softGreen" />
            </div>
        </section>
    </section>
</template>

<style scoped></style>
