<script setup>
const props = defineProps({
    rankList: {
        type: Array,
        default: () => []
    }
});

const emit = defineEmits(['addFriend']);
</script>

<template>
    <ul class="flex flex-col gap-y-2 min-h-fit max-h-72 w-full overflow-auto">
        <li class="flex items-center gap-x-2 cursor-pointer">
            <!-- 名次 -->
            <img class="w-8 h-8" :src="getAvatar()" alt="" />
            <!-- 頭像 -->
            <img class="w-10 h-10" :src="getAvatar()" alt="" />
            <!-- 資訊 -->
            <div class="w-full flex flex-col items-center">
                <div class="w-full flex justify-between">
                    <span class="text-white text-shadow-bk">
                        暱稱最長保留九個字
                    </span>
                    <span class="text-white text-shadow-bk">累計贏分</span>
                </div>

                <div class="w-full flex justify-between items-end">
                    <img
                        class="w-14"
                        src="@/assets/images/play-now/vip/vip-03.webp"
                        alt=""
                    />
                    <span class="text-yellow-400 text-shadow-bk text-lg">
                        {{ formatWithCommas(999999999) }}
                    </span>
                </div>
            </div>
        </li>
    </ul>
</template>
