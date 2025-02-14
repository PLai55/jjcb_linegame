<script setup>
import BasePopup from '@/components/play-now/popup/BasePopup.vue';
import Divider from '@/components/play-now/other/Divider.vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import { showReminder } from '../popup/popupService';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { ref } from 'vue';

const emit = defineEmits(['close', 'receive']);

const isOpen = defineModel();

async function confirmDelete() {
    await showReminder('確定要刪除信件？').then(async () => {
        showLoading();

        setTimeout(() => {
            isOpen.value = false;
            emit('close');
            hideLoading();
        }, 500);
    });
}

async function confirmReceive() {
    emit('receive');
    isOpen.value = false;
}
</script>
<template>
    <BasePopup :title="'信件'" v-model="isOpen" :withCloseUI="true">
        <template #content>
            <div class="px-4 text-white">
                <div class="text-center font-bold">信件主旨</div>
                <span class="text-gray-500 text-sm">01-17</span>
                <Divider />
                <p class="text-sm min-h-full max-h-80 overflow-y-auto">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Tempore pariatur, officia nemo esse fugit accusantium
                    debitis quaerat! Aspernatur consequuntur dolor maiores dicta
                    enim explicabo, alias rem ea corporis nesciunt eius. Lorem
                    ipsum dolor sit amet consectetur adipisicing elit. Modi non
                    accusantium dignissimos vel quia maiores doloribus itaque
                    ratione porro molestiae vero voluptas corrupti recusandae
                    enim soluta, quam, debitis error! Veniam! Lorem ipsum dolor
                    sit, amet consectetur adipisicing elit. Nostrum consequatur
                    cum enim porro beatae recusandae eveniet facere ab. Corrupti
                    sint hic impedit nemo voluptatum vero porro cum aspernatur
                    quos eius. Lorem ipsum, dolor sit amet consectetur
                    adipisicing elit. Quo sunt eligendi modi exercitationem.
                    Iste eos quaerat sapiente, ad doloremque ab! Et libero
                    consequuntur, necessitatibus numquam molestiae repellendus
                    eveniet accusamus debitis. Lorem ipsum dolor, sit amet
                    consectetur adipisicing elit. Qui exercitationem, quos
                    soluta illum, quibusdam sapiente fuga rem itaque porro non
                    dolore quam aut nam debitis ipsum, sed architecto vero odit!
                </p>
            </div>
        </template>
        <template #footer>
            <div class="px-4 pb-4">
                <Divider />
                <!-- 如果無獎勵 顯示刪除， 有獎勵顯示領取 -->
                <GenericBtn
                    :size="'small'"
                    :text="'刪除'"
                    :color="'red'"
                    :btn-fn="confirmDelete"
                />
                <GenericBtn
                    :size="'small'"
                    :text="'領取'"
                    :color="'green'"
                    :btn-fn="confirmReceive"
                />
            </div>
        </template>
    </BasePopup>
</template>
