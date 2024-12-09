<script setup>
import { ref, onMounted, watch } from 'vue';
import DropdownMenu from 'v-dropdown-menu';
import { ChevronDown, ChevronUp } from 'lucide-vue-next';
import { gameGroupList } from '@/api/member/my-game-data/gameGroupList';

const props = defineProps({
    selected: Array
});

const emit = defineEmits(['update:brandList']);
const brandList = ref([]);
const selectedBrandList = ref([]);
const displayCondition = ref('下拉選擇遊戲廠商');
const isConditionDropdownOpen = ref(false);

const getGameGroupList = async () => {
    try {
        const response = await gameGroupList();
        if (response.status === 'ok') {
            // console.log('gameGroupList API Response: ', response);
            brandList.value = response.data.list;
        }
    } catch (error) {
        console.error('Fetching API Error: ', error);
    }
};

watch(selectedBrandList, (newValue) => {
    if (selectedBrandList.length === 0) {
        displayCondition.value = '下拉選擇遊戲廠商';
    } else {
        displayCondition.value = selectedBrandList.value.join(',');
    }

    emit('update:brandList', newValue);
});

onMounted(() => {
    getGameGroupList();
});
</script>

<template>
    <dropdown-menu
        class="w-full"
        closeOnClickOutside
        @opened="isConditionDropdownOpen = true"
        @closed="isConditionDropdownOpen = false"
    >
        <template #trigger>
            <button
                class="w-full min-h-[40px] flex justify-between items-center flex-row"
            >
                <span>{{ displayCondition }}</span>
                <ChevronDown v-show="isConditionDropdownOpen === false" />
                <ChevronUp v-show="isConditionDropdownOpen === true" />
            </button>
        </template>

        <template #body>
            <ul class="text-left">
                <li
                    v-for="(item, index) in brandList"
                    class="min-h-[24px] flex justify-start items-start flex-row mt-[4px]"
                >
                    <input
                        type="checkbox"
                        :id="item.id"
                        :value="item.name"
                        class="h-[24px] w-[24px]"
                        v-model="selectedBrandList"
                    />
                    <label :for="item.id">
                        <p class="px-[12px] h-[24px]">
                            {{ item.displayName }}
                        </p>
                    </label>
                </li>
            </ul>
        </template>
    </dropdown-menu>
</template>

<style scoped>
.v-dropdown-menu {
    .current {
        background-color: #45220133;
        border-radius: 32px;
    }
}
</style>
