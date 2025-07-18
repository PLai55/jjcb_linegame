<script setup>
import { isSoundsOpen, menuBtnSound } from '@/utils/soundsManager';

const props = defineProps({
    menu: {
        type: Array,
        required: true
    },
    activeProvider: {
        type: Object,
        default: () => {}
    }
});

const model = defineModel();

const isActive = (game) => {
    if (
        (game.menuLevel && game.menuLevel > 1) ||
        game.type_name === props.activeProvider.provider_name
    ) {
        return model.value.type_name === game.type_name;
    }
    return model.value.type === game.type;
};

const handleClick = (g) => {
    if (isSoundsOpen.value) {
        menuBtnSound.currentTime = 0;
        menuBtnSound.play();
    }
    model.value = { ...g };
};
</script>
<template>
    <ul
        class="flex flex-col gap-y-4 sticky top-14 h-[calc(100vh-200px)] overflow-y-auto pb-10 scrollbar-hide"
    >
        <li
            v-for="(provider, index) in props.menu"
            :key="`gameTypeIndex__${index}`"
            class="w-20 flex flex-col items-center border rounded-lg p-0.5 shadow-md cursor-pointer"
            :class="[
                isActive(provider)
                    ? 'bg-active text-[#CA3045]'
                    : 'bg text-gray-850'
            ]"
            @click="handleClick(provider)"
        >
            <img :src="provider.type_pic" alt="" class="h-8" />
            <span class="tracking-wider">
                {{ provider.type_name.toUpperCase() }}
            </span>
        </li>
    </ul>
</template>
<style scoped>
.bg {
    background: linear-gradient(180deg, #ffffff 0%, #fff2e3 100%);
}

.bg-active {
    background: linear-gradient(180deg, #ffffff 0%, #ffdede 100%);
}
::-webkit-scrollbar {
    display: none;
}

.scrollbar-hide {
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE and Edge */
}

.scrollbar-hide::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera */
}
</style>
