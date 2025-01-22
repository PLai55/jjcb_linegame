<script setup>
const activeGuideTab = defineModel();
</script>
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
                        點擊右上角「更多」按鈕
                    </span>
                    <p>
                        點擊 Chrome 瀏覽器右上角的「更多」圖示（三個垂直點）。
                    </p>
                    <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/android-step1.webp"
                        alt="點擊右上角「更多」按鈕"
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
                        選擇「網站設定」
                    </span>
                    <p>下拉找尋「網站設定」</p>
                    <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/android-blocking-step2.webp"
                        alt="選擇「網站設定」，下拉找尋「網站設定」，在下拉選單中，找到並點選「網站設定」。"
                    />
                    <p>在下拉選單中，找到並點選「網站設定」。</p>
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
                        允許彈出式視窗與重新導向
                    </span>
                    <p>
                        在網站設定頁面，找到「彈出式視窗與重新導向」選項，點擊後將其設為「允許」。。
                    </p>
                    <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/android-blocking-step1.webp"
                        alt="在網站設定頁面，找到「彈出式視窗與重新導向」選項，點擊後將其設為「允許」。"
                    />
                </div>
            </div>
        </li>
    </ol>
    <p class="font-bold">
        完成以上步驟後，彈出式視窗功能將恢復正常，您可以重新操作以進行相關操作！
    </p>
</template>
