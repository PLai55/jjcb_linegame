<script setup>
import router from '@/router';
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const articleData = ref(null);
const articles = import.meta.glob('/src/assets/data/topic/*.json', {
    eager: true,
    import: 'default'
});

const images = import.meta.glob('/src/assets/images/topic/*', {
    eager: true,
    import: 'default'
});

const articleLinks = computed(() => {
    const extractLinks = (sections) => {
        const links = [];
        sections.forEach((section) => {
            if (section.title && section.id) {
                links.push({
                    title: `【${section.title}】`,
                    id: `#${section.id}`
                });
            }

            if (section.subsections) {
                section.subsections.forEach((subsection) => {
                    if (subsection.id && subsection.title) {
                        links.push({
                            title: `【${subsection.title}】`,
                            id: `#${subsection.id}`
                        });
                    }
                });
            }
        });
        return links;
    };

    return extractLinks(articleData.value.sections);
});

const loadArticleData = (id) => {
    try {
        const filePath = `/src/assets/data/topic/${id}.json`;
        const article = articles[filePath];

        if (!article) {
            router.push('/topic');
        }

        const mainImagePath = `/src/assets/images/topic/${article.image.src}`;
        article.image.src = images[mainImagePath];

        article.sections.forEach((section) => {
            if (section.content) {
                section.content.forEach((content) => {
                    if (content.image) {
                        const sectionImagePath = `/src/assets/images/topic/${content.image.src}`;
                        content.image.src = images[sectionImagePath];
                    }
                });
            }

            if (section.subsections) {
                section.subsections.forEach((subsection) => {
                    subsection.content.forEach((content) => {
                        if (content.image) {
                            const subsectionImagePath = `/src/assets/images/topic/${content.image.src}`;
                            content.image.src = images[subsectionImagePath];
                        }
                    });
                });
            }
        });

        return article;
    } catch (error) {
        console.error(error);
    }
};

const scrollTo = (selector) => {
    const targetElement = document.querySelector(selector);
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
};

onMounted(async () => {
    const id = route.params.id;
    articleData.value = await loadArticleData(id);
});
</script>

<template>
    <section
        v-if="articleData"
        class="lg:w-3/4 pt-[200px] flex flex-col gap-y-8 px-4 mb-20"
    >
        <div class="flex flex-col lg:flex-row justify-between lg:gap-x-10">
            <div class="flex flex-col gap-y-4 text-left">
                <span class="text-5xl font-bold text-shadow-title lg:text-6xl">
                    {{ articleData?.title || 'Loading...' }}
                </span>
                <div class="flex items-center text-sm gap-x-10 pl-8">
                    <span class="font-bold">{{ articleData.date }}</span>
                    <span class="bg-gray-300 font-bold px-2 py-1">
                        {{ articleData.tags }}
                    </span>
                </div>
                <div class="mt-10 pl-8">
                    <p class="text-lg">{{ articleData?.summary }}</p>
                </div>
            </div>
            <div class="flex flex-col items-center">
                <img
                    class="lg:min-w-[300px] lg:w-3/4 max-w-[300px] max-h-[300px] object-center"
                    :src="articleData?.image.src"
                    :alt="articleData?.image.alt"
                />
                <p class="text-xs">{{ articleData?.image.caption }}</p>
            </div>
        </div>

        <section class="flex flex-col lg:flex-row justify-between gap-y-4">
            <div
                class="flex flex-col text-left bg-coffee text-white rounded-lg font-bold p-4 gap-y-4 h-fit lg:w-1/5"
            >
                <p class="text-yellow-300 font-bold">快速導引</p>
                <ul class="flex flex-col gap-y-2">
                    <li
                        v-for="article in articleLinks"
                        :key="article.id"
                        class="text-sm"
                    >
                        <a href="#" @click.prevent="scrollTo(article.id)">
                            {{ article.title }}
                        </a>
                    </li>
                </ul>
            </div>
            <div class="flex flex-col gap-y-8 text-left lg:w-3/4">
                <div
                    v-for="section in articleData?.sections"
                    :key="section.id"
                    class="flex flex-col gap-y-6"
                >
                    <span
                        :id="section.id"
                        class="text-3xl font-bold text-shadow-subtitle lg:text-5xl relative z-10 after:will-change-transform after:-z-10 after:absolute after:content[''] after:left-0 after:bottom-0 after:lg:bottom-2 after:w-24 after:h-4 after:bg-yellow-300"
                    >
                        {{ section.title }}
                    </span>
                    <div
                        v-for="(content, index) in section.content"
                        :key="index"
                    >
                        <p v-if="typeof content === 'string'">
                            {{ content }}
                        </p>
                        <a v-else-if="content.link_text" :href="content.url">
                            {{ content.link_text }}
                        </a>
                        <ul v-else-if="content.list" class="pl-4 list-decimal">
                            <li
                                v-for="(listItem, listIndex) in content.list"
                                :key="`list__${listIndex}`"
                            >
                                {{ listItem }}
                            </li>
                        </ul>
                        <img
                            v-else-if="content.image"
                            :src="content.image.src"
                            :alt="content.image.alt"
                            class="min-w-[300px] w-3/4 mx-auto lg:mx-0 lg:w-1/3"
                        />
                    </div>

                    <div v-if="section.subsections">
                        <div
                            v-for="subsection in section.subsections"
                            :key="subsection.id"
                            class="flex flex-col gap-y-4"
                            :id="subsection.id"
                        >
                            <p class="text-blue-950 text-3xl font-bold">
                                {{ subsection.title }}
                            </p>
                            <div
                                v-for="(
                                    subContent, subIndex
                                ) in subsection.content"
                                :key="subIndex"
                            >
                                <p
                                    v-if="typeof subContent === 'string'"
                                    class="mb-4"
                                >
                                    {{ subContent }}
                                </p>
                                <img
                                    v-else-if="subContent.image"
                                    :src="subContent.image.src"
                                    :alt="subContent.image.alt"
                                    class="min-w-[300px] w-3/4 mx-auto lg:mx-0 lg:w-1/3"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </section>
</template>
