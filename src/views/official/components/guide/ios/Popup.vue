<script setup></script>
<template>
    <div class="flex flex-col gap-y-4 my-10 px-4">
        <p>
            為了確保您擁有更流暢的使用體驗，建議將您的 iOS 系統升級至 17.0.1
            或以上版本。
        </p>
        <p>
            若您遇到彈出視窗被封鎖（如下圖所示），請依以下步驟關閉彈出式視窗的阻擋功能：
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
                        打開「設定」
                    </span>
                    <p>
                        在您的 iPhone 上，進入「設定」，然後向下滑動找到並點選
                        Safari。
                    </p>
                    <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/ios-blocking01.jpg"
                        alt="在您的 iPhone 上，進入「設定」，然後向下滑動找到並點選
                        Safari。"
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
                        關閉「阻擋彈出式視窗」
                    </span>
                    <p>
                        進入 Safari
                        設定頁面後，找到「阻擋彈出式視窗」選項，將其關閉即可。
                    </p>
                    <img
                        class="min-w-[250px] w-1/2 mx-auto"
                        src="@/assets/images/official/ios-step1.jpg"
                        alt="進入 Safari
                        設定頁面後，找到「阻擋彈出式視窗」選項，將其關閉即可。"
                    />
                </div>
            </div>
        </li>
    </ol>
    <div class="py-20">
        <p class="text-coffee text-lg font-bold">
            完成以上步驟後，彈出式視窗功能將恢復正常，您可以重新操作以進行相關操作！
        </p>
    </div>
</template>
