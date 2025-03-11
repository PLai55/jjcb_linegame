<script setup>
import DividerMini from '@/components/official/DividerMini';
import { useUTMSource } from '@/composables/useUTMSource';
import AOS from 'aos';
import { onMounted } from 'vue';

const { qrCodeImage } = useUTMSource();
onMounted(() => {
    AOS.init();
});
</script>

<template>
    <section
        data-aos="fade-up"
        data-aos-duration="1500"
        class="w-full pt-[200px]"
    >
        <section class="w-2/3 mx-auto">
            <span class="text-5xl text-shadow-title font-bold xs:text-6xl">
                儲值點數
            </span>
            <DividerMini />
        </section>
        <section class="px-4 lg:px-0 lg:w-2/3 mx-auto my-10">
            <h3 class="w-fit border-b-4 border-b-blue-400 xs:text-left">
                限時儲值優惠盡在金金財寶
            </h3>
            <p class="my-4 text-left">
                遊戲中會不定期彈出專屬優惠提示，機會難得，千萬不要錯過！小襄貼心提醒您，順手點一下即可輕鬆領取，讓您好運滿滿，財源滾滾！
            </p>
            <div class="py-6">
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
                                    掃描 QR Code 開啟金金財寶商城頁
                                </span>
                                <p>
                                    使用 LINE
                                    掃描行動條碼，即可立即開啟金金財寶商城頁面。
                                </p>
                                <img
                                    class="min-w-[250px] w-1/2 mx-auto rounded-2xl p-2 bg-white"
                                    :src="qrCodeImage"
                                    alt=""
                                />
                                <p>
                                    畫面將自動跳轉至商城，若未自動轉導，您可至大廳內點擊「商城」按鈕，手動進入。
                                </p>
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
                                    選擇儲值方式與商品
                                </span>

                                <img
                                    class="min-w-[250px] w-1/2 mx-auto"
                                    src="@/assets/images/official/topup-1.webp"
                                    alt=""
                                />
                                <p>
                                    畫面將自動跳轉至商城，若未自動轉導，您可至大廳內點擊「商城」按鈕，手動進入。
                                </p>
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
                                    選擇儲值方式與商品
                                </span>

                                <img
                                    class="min-w-[250px] w-1/2 mx-auto"
                                    src="@/assets/images/official/topup-2.webp"
                                    alt="選擇儲值方式與商品，進入商城後，選擇您喜愛的儲值方式與商品，即可輕鬆完成儲值！"
                                />
                                <p>
                                    進入商城後，選擇您喜愛的儲值方式與商品，即可輕鬆完成儲值！
                                </p>
                            </div>
                        </div>
                    </li>
                </ol>
            </div>
        </section>
        <div></div>
    </section>
</template>
