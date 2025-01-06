<script setup></script>
<template>
    <ol class="flex flex-col items-center mx-auto space-y-8 my-10">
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
                        設定瀏覽器
                    </span>
                    <p>
                        請將您的 Android 手機預設瀏覽器設定為 Chrome
                        瀏覽器，以確保安裝過程順暢。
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
            class="w-full flex justify-center relative after:content-[''] after:w-0.5 after:h-full after:bg-gray-200 after:inline-block after:absolute after:-bottom-11 after:left-4 lg:after:left-5"
        >
            <div class="w-full flex items-start gap-x-2 lg:gap-x-8">
                <span
                    class="w-8 h-8 aspect-square bg-gray-400 outline outline-white rounded-full flex justify-center items-center text-2xl text-gray-800 lg:w-10 lg:h-10"
                >
                    2
                </span>
                <div class="flex flex-col items-start gap-y-4">
                    <span class="text-xl text-blue-800 font-bold">
                        點擊「更多」圖示
                    </span>
                    <p>在瀏覽器右上角，點擊「更多」按鈕，展開操作選單。</p>
                    <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/android-step1.jpg"
                        alt=""
                    />
                </div>
            </div>
        </li>
        <li class="w-full flex justify-center relative">
            <div class="w-full flex items-start gap-x-2 lg:gap-x-8">
                <span
                    class="w-8 h-8 aspect-square bg-gray-400 outline outline-white rounded-full flex justify-center items-center text-2xl text-gray-800 lg:w-10 lg:h-10"
                >
                    3
                </span>
                <div class="flex flex-col items-start gap-y-4">
                    <span class="text-xl text-blue-800 font-bold">
                        選擇「安裝應用程式」
                    </span>
                    <p>在操作選單中點擊「安裝應用程式」，即可快速完成安裝。</p>
                    <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/android-step2.jpg"
                        alt=""
                    />
                </div>
            </div>
        </li>
    </ol>
    <p class="">
        按照這些簡單步驟，立即加入金金財寶，隨時掌握好康活動，輕鬆開啟娛樂之旅！
    </p>
    <div class="flex flex-col items-center gap-y-4 mt-8">
        <p class="text-coffee text-2xl font-bold">
            安裝並登入後，記得啟用推播通知，隨時掌握專屬紅包與優惠訊，不錯過任何精彩活動！
        </p>
        <button
            class="flex items-center bg-coffee px-4 py-2 rounded-xl shadow-2xl text-white text-2xl"
        >
            訂閱通知教學＞
        </button>
    </div>
</template>
