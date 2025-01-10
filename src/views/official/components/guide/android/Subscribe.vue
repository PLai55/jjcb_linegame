<script setup>
const activeGuideTab = defineModel();
</script>
<template>
    <div class="text-red-500 font-bold my-10">
        注意：由於每個 Android
        裝置的設定方式可能略有不同，若仍無法成功開啟通知，請聯繫客服人員協助處理。
    </div>
    <ol class="flex flex-col items-center mx-auto space-y-8">
        <li
            class="w-full flex relative after:content-[''] after:w-0.5 after:h-full after:bg-gray-200 after:inline-block after:absolute after:-bottom-11 after:left-4 lg:after:left-5"
        >
            <div class="w-full flex items-start gap-x-2 lg:gap-x-8">
                <span
                    class="w-8 h-8 aspect-square bg-gray-400 outline outline-white rounded-full flex justify-center items-center text-2xl text-gray-800 lg:w-10 lg:h-10"
                >
                    1
                </span>
                <div class="flex flex-col items-start gap-y-4">
                    <span class="text-xl text-blue-800 font-bold">
                        開啟「設定」應用程式
                    </span>
                    <p>進入您的 Android 裝置設定頁面，選擇「通知與狀態列」。</p>
                    <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/android-blocking-step1.webp"
                        alt="進入您的 Android 裝置設定頁面，選擇「通知與狀態列」。"
                    />
                </div>
            </div>
        </li>
        <li
            class="w-full flex relative after:content-[''] after:w-0.5 after:h-full after:bg-gray-200 after:inline-block after:absolute after:-bottom-11 after:left-4 lg:after:left-5"
        >
            <div class="w-full flex items-start gap-x-2 lg:gap-x-8">
                <span
                    class="w-8 h-8 aspect-square bg-gray-400 outline outline-white rounded-full flex justify-center items-center text-2xl text-gray-800 lg:w-10 lg:h-10"
                >
                    2
                </span>
                <div class="flex flex-col items-start gap-y-4">
                    <span class="text-xl text-blue-800 font-bold">
                        進入「通知管理」
                    </span>
                    <p>在通知與狀態列選項中，找到並點擊「通知管理」。</p>
                    <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/android-subscribe-2.webp"
                        alt="在通知與狀態列選項中，找到並點擊「通知管理」。"
                    />
                </div>
            </div>
        </li>
        <li
            class="w-full flex relative after:content-[''] after:w-0.5 after:h-full after:bg-gray-200 after:inline-block after:absolute after:-bottom-11 after:left-4 lg:after:left-5"
        >
            <div class="w-full flex items-start gap-x-2 lg:gap-x-8">
                <span
                    class="w-8 h-8 aspect-square bg-gray-400 outline outline-white rounded-full flex justify-center items-center text-2xl text-gray-800 lg:w-10 lg:h-10"
                >
                    3
                </span>
                <div class="flex flex-col items-start gap-y-4">
                    <span class="text-xl text-blue-800 font-bold">
                        找到「金金財寶」選項
                    </span>
                    <p>
                        在通知管理列表中，搜尋或滑動找到「金金財寶」應用程式，然後點擊進入詳細設定。
                    </p>
                    <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/android-subscribe-3.webp"
                        alt="在通知管理列表中，搜尋或滑動找到「金金財寶」應用程式，然後點擊進入詳細設定。"
                    />
                </div>
            </div>
        </li>
        <li
            class="w-full flex relative after:content-[''] after:w-0.5 after:h-full after:bg-gray-200 after:inline-block after:absolute after:-bottom-11 after:left-4 lg:after:left-5"
        >
            <div class="w-full flex items-start gap-x-2 lg:gap-x-8">
                <span
                    class="w-8 h-8 aspect-square bg-gray-400 outline outline-white rounded-full flex justify-center items-center text-2xl text-gray-800 lg:w-10 lg:h-10"
                >
                    4
                </span>
                <div class="flex flex-col items-start gap-y-4">
                    <span class="text-xl text-blue-800 font-bold">
                        開啟「允許通知」
                    </span>
                    <p>
                        將「允許通知」選項切換為開啟狀態，確保可以接收推播訊息。
                    </p>
                    <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/android-subscribe-4.webp"
                        alt="將「允許通知」選項切換為開啟狀態，確保可以接收推播訊息。"
                    />
                </div>
            </div>
        </li>
        <li
            class="w-full flex relative after:content-[''] after:w-0.5 after:h-full after:bg-gray-200 after:inline-block after:absolute after:-bottom-11 after:left-4 lg:after:left-5"
        >
            <div class="w-full flex items-start gap-x-2 lg:gap-x-8">
                <span
                    class="w-8 h-8 aspect-square bg-gray-400 outline outline-white rounded-full flex justify-center items-center text-2xl text-gray-800 lg:w-10 lg:h-10"
                >
                    5
                </span>
                <div class="flex flex-col items-start gap-y-4">
                    <span class="text-xl text-blue-800 font-bold">
                        滑掉遊戲並重新開啟
                    </span>
                    <p>
                        完成上述設定後，請滑掉遊戲介面，然後重新啟動金金財寶應用程式。
                    </p>
                </div>
            </div>
        </li>
        <li
            class="w-full relative after:content-[''] after:w-0.5 after:h-full after:bg-gray-200 after:inline-block after:absolute after:-bottom-11 after:left-4 lg:after:left-5"
        >
            <div class="w-full flex items-start gap-x-2 lg:gap-x-8">
                <span
                    class="w-8 h-8 aspect-square bg-gray-400 outline outline-white rounded-full flex justify-center items-center text-2xl text-gray-800 lg:w-10 lg:h-10"
                >
                    6
                </span>
                <div class="flex flex-col items-start gap-y-4">
                    <span class="text-xl text-blue-800 font-bold">
                        回到遊戲設定頁面開啟「訂閱通知」
                    </span>
                    <p>
                        在遊戲內的設定頁面，確認啟用「訂閱通知」功能，以接收專屬活動與紅包資訊。
                    </p>
                </div>
            </div>
        </li>
        <li class="w-full relative">
            <div class="w-full flex items-start gap-x-2 lg:gap-x-8">
                <span
                    class="w-8 h-8 aspect-square bg-gray-400 outline outline-white rounded-full flex justify-center items-center text-2xl text-gray-800 lg:w-10 lg:h-10"
                >
                    7
                </span>
                <div class="flex flex-col items-start gap-y-4">
                    <span class="text-xl text-blue-800 font-bold">
                        設定完成！
                    </span>
                    <p>
                        您已成功開啟「訂閱通知」，隨時掌握最新優惠與活動推播！
                    </p>
                </div>
            </div>
        </li>
    </ol>
</template>
