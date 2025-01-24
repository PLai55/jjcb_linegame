<script setup>
import { ref } from 'vue';
import BaseDialog from './BaseDialog.vue';
import { openPlayNow } from '@/utils/common';

const isOpen = defineModel();
const isChecked = ref(false);

const goPlayForWeb = () => {

    isOpen.value = false
    openPlayNow()
}

const handleReminderCheck = () => {
  if (isChecked.value) {
    localStorage.setItem('hideReminder', 'true');
  } else {
    localStorage.removeItem('hideReminder')
  }
};
</script>
<template>
    <BaseDialog v-model="isOpen">
        <template #title>
            <span class="text-center text-2xl">全新 WEB 版重磅登場！帳號合併服務開跑</span>
        </template>
        <template #content>
            <div class="text-left p-4 leading-7">
                <span>很高興通知各位金寶：</span>
                <p class="xs:pl-8">
                    <span class="font-bold">
                        金金財寶WEB版已於 2025 年 1 月 22 日隆重上線！
                    </span>
                    <br />
                    全新內容、更多遊戲選擇，打造前所未有的極致娛樂新體驗！為配合系統更新，提供
                    APP 帳號的合併服務，相關資訊如下：
                </p>
                <p class="pt-4">
                    <span class="font-bold">申請合併時限：</span>
                    <br />
                    <span class="text-red-600">
                        2025-02-03 00:00 ～ 2025-02-28 23:59
                    </span>
                </p>
                <div class="pt-2">
                    <span>
                        為確保您的遊戲旅程無縫銜接，特提供 APP 帳號合併至 WEB
                        版的專屬服務：
                    </span>
                    <ul class="xs:pl-8 list-decimal">
                        <li>
                            原有帳號全面升級：合併後，您的帳號資料與餘額將安全移轉至
                            WEB 版，享受更豐富的遊戲內容！
                        </li>
                        <li>
                            資料無憂轉移：現行 APP
                            的資料將同步關閉，讓您輕鬆過渡至 WEB
                            版，體驗升級版的金金財寶。
                        </li>
                    </ul>
                    <p>現在就前往 WEB 版，開啟嶄新娛樂之旅！</p>
                    <a class="cursor-pointer" @click="goPlayForWeb">
                        <span class="mr-1">&#128073</span>
                        <span class="text-indigo-500">立即體驗WEB版</span>
                    </a>
                </div>
                <p class="mt-4 font-bold text-center">如有疑問，歡迎聯繫24H客服（官方LINE@9453vip），將有專人隨時為您提供協助！</p>
                <div class="flex justify-center">
                    <a href="https://lin.ee/kotW071" target="_blank">
                        <img src="@/assets/images/official/line-official.png" alt="LINE官方帳號">
                    </a>
                </div>
            </div>
        </template>
        <template #footer>
            <div class="flex flex-col items-center gap-y-4">
                <div class="flex flex-col lg:flex-row gap-y-4 lg:w-2/3 justify-around">
                    <a href="https://lin.ee/kotW071" target="_blank" class="px-8 py-4 text-xl bg-green-500 text-white rounded-xl">立即申請</a>
                    <button type="button" class="px-8 py-4 text-xl bg-gray-400 text-white rounded-xl" @click="isOpen = false">下次再說</button>
                </div>
                <div class="flex cursor-pointer">
                    <input type="checkbox" id="reminder-check" class="mr-2" v-model="isChecked" @change="handleReminderCheck">
                    <label for="reminder-check" >
                        已經申請，不再提醒
                    </label>
                </div>
            </div>
        </template>
    </BaseDialog>
</template>
