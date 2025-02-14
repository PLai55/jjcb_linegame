<script setup></script>
<template>
    <div class="bg-gray-300 rounded-xl relative cursor-pointer">
        <span
            class="absolute z-10 left-0 translate-x-4 -translate-y-1.5 text-sm text-red-500 italic text-shadow-white"
        >
            NEW
        </span>
        <div class="flex items-center p-4">
            <div
                class="flex flex-col items-start justify-between overflow-hidden w-full"
            >
                <p
                    class="text-coffee w-full font-bold text-ellipsis whitespace-nowrap overflow-hidden"
                >
                    信件主旨信件主旨信件主旨信件主旨信件主旨信件主旨
                </p>
                <span class="text-gray-500 text-xs">01-17</span>
            </div>
            <div class="ml-auto h-10 w-10">
                <img src="@/assets/images/play-now/gift-icon.png" alt="" />
            </div>
        </div>
    </div>
</template>
