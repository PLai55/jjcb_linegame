<script setup>
import { FileDown } from 'lucide-vue-next';
const filetList = [
    {
        title: '會員密碼變更申請表',
        url: 'https://drive.google.com/file/d/16DNaRiTGPWfV77iVPFLl4izTgtjNAWPv/view?usp=drive_link'
    },
    {
        title: '手機門號變更申請表',
        url: 'https://drive.google.com/file/d/1KfDCR6Z-enJInAzuoxvckKs_eFuiXgxk/view?usp=drive_link'
    },
    {
        title: '會員復權、調閱申請表',
        url: 'https://drive.google.com/file/d/1a-SmEHGI9NTRyZxuDjdasrdg_qA_8rtZ/view?usp=drive_link'
    },
    {
        title: '繳款證明表',
        url: 'https://drive.google.com/file/d/1YM3tBLftxQoHLXYKinsWbIIYcQfT5DsV/view?usp=drive_link'
    }
];
</script>
<template>
    <section class="text-left leading-7">
        <ul class="flex flex-col gap-y-8">
            <li
                v-for="(file, index) in filetList"
                :key="`file__${index}`"
                class="border-b"
            >
                <a
                    :href="file.url"
                    target="_blank"
                    class="flex items-center px-4 py-2"
                >
                    <FileDown :size="40" class="text-red-600" />
                    <span class="mx-auto font-bold text-gray-500 text-2xl">
                        {{ file.title }}
                    </span>
                </a>
            </li>
        </ul>
    </section>
</template>
