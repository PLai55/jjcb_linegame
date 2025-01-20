<script setup>
const activeGuideTab = defineModel();
</script>
<template>
    <div class="flex flex-col gap-y-4 my-10 px-4">
        <p>
            若要正常使用「訂閱通知」功能，請先將您的 iOS 系統升級至 17.0.1
            或以上版本，並依照以下步驟完成設置：
        </p>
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
                    <p>進入 iPhone 的「設定」，選擇「通知」。</p>
                    <!-- <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/ios-subscribe01.jpg"
                        alt="在您的 iPhone 上，進入「設定」，然後向下滑動找到並點選
                        Safari。"
                    /> -->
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
                        找到「金金財寶」選項
                    </span>
                    <p>在通知列表中找到「金金財寶」，並點擊進入。</p>
                    <!-- <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/ios-subscribe02.jpg"
                        alt="進入 Safari
                        設定頁面後，找到「阻擋彈出式視窗」選項，將其關閉即可。"
                    /> -->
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
                    3
                </span>
                <div class="flex flex-col items-start gap-y-4">
                    <span class="text-xl text-blue-800 font-bold">
                        開啟「允許通知」
                    </span>
                    <p>
                        將「允許通知」選項切換為開啟狀態，確保您能接收相關推播訊息。
                    </p>
                    <!-- <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/ios-subscribe03.jpg"
                        alt="進入 Safari
                        設定頁面後，找到「阻擋彈出式視窗」選項，將其關閉即可。"
                    /> -->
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
                        滑掉遊戲並重新開啟
                    </span>
                    <p>
                        完成上述設定後，請滑掉遊戲介面，然後重新啟動金金財寶應用程式。
                    </p>
                    <!-- <img class="w-1/2" src="" alt="" /> -->
                </div>
            </div>
        </li>
        <li class="w-full flex relative">
            <div class="w-full flex items-start gap-x-2 lg:gap-x-8">
                <span
                    class="w-8 h-8 aspect-square bg-gray-400 outline outline-white rounded-full flex justify-center items-center mr-3 text-2xl text-gray-800 lg:w-10 lg:h-10"
                >
                    4
                </span>
                <div class="flex flex-col items-start gap-y-4">
                    <span class="text-xl text-blue-800 font-bold">
                        回到遊戲設定開啟「訂閱通知」
                    </span>
                    <p>
                        進入遊戲設定頁面，確認已啟用「訂閱通知」功能，以接收專屬優惠與活動資訊。
                    </p>
                    <!-- <img
                        class="w-1/2"
                        src="@/assets/images/official/ios-step1.jpg"
                        alt="進入 Safari
                        設定頁面後，找到「阻擋彈出式視窗」選項，將其關閉即可。"
                    /> -->
                </div>
            </div>
        </li>
    </ol>
    <p class="mt-10 font-bold">
        設定完成！您現在已成功開啟「訂閱通知」，隨時掌握第一手紅包與活動推播！
    </p>
</template>
