<script setup>
import Tabs from '@/components/visuals/Tabs.vue';
import DividerMini from '@/components/visuals/DividerMini';
import iOS_Shortcut from '@/views/official/components/guide/ios/Shortcut.vue';
import iOS_Popup from '@/views/official/components/guide/ios/Popup.vue';
import iOS_Subscribe from '@/views/official/components/guide/ios/Subscribe.vue';
import Android_Shortcut from '@/views/official/components/guide/android/Shortcut.vue';
import Android_Popup from '@/views/official/components/guide/android/Popup.vue';
import Android_Subscribe from '@/views/official/components/guide/android/Subscribe.vue';
import AOS from 'aos';
import { computed, onMounted, ref } from 'vue';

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
const componentMap = {
    捷徑教學: {
        iOS: iOS_Shortcut,
        Android: Android_Shortcut
    },
    阻擋視窗教學: {
        iOS: iOS_Popup,
        Android: Android_Popup
    },
    訂閱通知教學: {
        iOS: iOS_Subscribe,
        Android: Android_Subscribe
    }
};
const activeGuideTab = ref(guideList[0]);
const activeTab = ref(systemList[0]);

const currentComponent = computed(() => {
    const guideLabel = activeGuideTab.value.label;
    const systemLabel = activeTab.value.label;
    return componentMap[guideLabel][systemLabel];
});

onMounted(() => {
    AOS.init();
});
</script>

<template>
    <section class="w-full pt-[200px]">
        <section>
            <ul
                class="min-w-[350px] fixed z-20 left-1/2 -translate-x-1/2 top-32 flex justify-around mx-auto bg-deepPurple p-2 rounded-full backdrop-blur-3xl"
            >
                <li
                    v-for="(guide, index) in guideList"
                    :key="`guide__${index}`"
                    class="flex items-center"
                >
                    <button
                        class="text-white text-sm font-extrabold font-stretch-90 px-4 py-3 rounded-full"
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
            <section
                data-aos="fade-up"
                data-aos-duration="1500"
                :key="activeGuideTab.type"
            >
                <div>
                    <h1 class="title">{{ activeGuideTab.label }}</h1>
                    <DividerMini />
                    <div class="lg:w-1/3 flex justify-center mx-auto">
                        <Tabs :tab-list="systemList" v-model="activeTab" />
                    </div>
                    <hr class="border-softGreen" />
                </div>
                <section class="w-4/5 lg:w-2/3 mx-auto">
                    <component :is="currentComponent" />
                </section>
            </section>
        </section>
    </section>
</template>

<style scoped></style>
