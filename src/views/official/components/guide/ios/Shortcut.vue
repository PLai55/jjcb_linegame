<script setup>
const activeGuideTab = defineModel();
</script>
<template>
    <div class="my-10 px-4">
        為了確保您擁有更流暢的使用體驗，建議將您的iOS系統升級至 17.0.1
        或以上版本。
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
                <div class="flex flex-col items-start sm:gap-y-4">
                    <span class="text-xl text-blue-800 font-bold">
                        設定瀏覽器
                    </span>
                    <p>
                        預設瀏覽器設定為 Safari 瀏覽器，然後掃描下方 QR
                        Code，前往安裝頁面。
                    </p>
                    <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/qr-pwa-login.png"
                        alt=""
                    />
                </div>
            </div>
        </li>
        <li
            class="w-full flex relative after:content-[''] after:w-0.5 after:h-full after:bg-gray-200 after:inline-block after:absolute after:-bottom-11 after:left-4 lg:after:left-5"
        >
            <div class="w-full flex items-start gap-x-2 lg:gap-x-8">
                <span
                    class="w-8 h-8 aspect-square bg-gray-400 outline outline-white rounded-full flex justify-center items-center mr-3 text-2xl text-gray-800 lg:w-10 lg:h-10"
                >
                    2
                </span>
                <div class="flex flex-col items-start gap-y-4">
                    <span class="text-xl text-blue-800 font-bold">
                        點擊「分享」按鈕
                    </span>
                    <p>
                        進入安裝頁面後，點擊 Safari
                        下方工具列的「分享」按鈕，展開選項列表。
                    </p>
                    <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/ios-shortcut-1.webp"
                        alt="點擊「分享」按鈕，進入安裝頁面後，點擊 Safari
                        下方工具列的「分享」按鈕，展開選項列表。"
                    />
                </div>
            </div>
        </li>
        <li class="w-full flex justify-center relative">
            <div class="w-full flex items-start gap-x-2 lg:gap-x-8">
                <span
                    class="w-8 h-8 aspect-square bg-gray-400 outline outline-white rounded-full flex justify-center items-center mr-3 text-2xl text-gray-800 lg:w-10 lg:h-10"
                >
                    3
                </span>
                <div class="flex flex-col items-start gap-y-4">
                    <span class="text-xl text-blue-800 font-bold">
                        選擇「加入主畫面」
                    </span>
                    <p>在選項列表中點擊「加入主畫面」，即完成安裝。</p>
                    <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/ios-shortcut-2.webp"
                        alt="選擇「加入主畫面」，在選項列表中點擊「加入主畫面」，即完成安裝。"
                    />
                </div>
            </div>
        </li>
    </ol>
    <div class="flex flex-col items-center gap-y-4 mt-20 px-4 lg:px-0">
        <p class="text-coffee text-lg lg:text-2xl font-bold">
            安裝並登入後，記得啟用推播通知，隨時掌握專屬紅包與優惠資訊，不錯過任何精彩活動！
        </p>
        <button
            type="button"
            class="flex items-center bg-coffee px-4 py-2 rounded-xl shadow-2xl text-white text-2xl"
            @click="
                activeGuideTab = {
                    type: 2,
                    label: '訂閱通知教學'
                }
            "
        >
            訂閱通知教學＞
        </button>
    </div>
</template>
