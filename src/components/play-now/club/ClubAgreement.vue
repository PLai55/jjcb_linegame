<script setup>
import { agreerights } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { defineAsyncComponent, inject, markRaw, ref } from 'vue';

const popupManager = inject('popupManager');
const { navigateToPage } = popupManager;
const userInfoStore = useUserInfoStore();
const agreed = ref(false);

const agreebtn = async () => {
    if (!agreed.value) {
        return;
    }
    showLoading();
    try {
        await agreerights();
        await userInfoStore.updateUserInformation();
        navigateToPage({
            icon: 'club',
            text: '公會',
            content: markRaw(
                defineAsyncComponent(
                    () => import('@/components/play-now/club/ClubIndex.vue')
                )
            ),
            title: ['我的公會', '公會說明'],
            defaultActiveIndex: 0,
            vip: 0
        });
    } catch (error) {
        console.error('俱樂部權益送出失敗', error);
    } finally {
        hideLoading();
    }
};
</script>
<template>
    <div class="px-4 max-h-[80dvh] overflow-y-auto pb-20">
        <div class="gradient-divider-text py-2 my-5">
            <span
                class="text-white bg-[#B07F61] py-2 px-6 rounded-full inset-shadow-custom"
            >
                公會權益
            </span>
        </div>
        <div class="text-[#EBE5D4] text-xs text-left mb-2">
            公會長的權利與義務
        </div>
        <ul
            class="list-decimal flex flex-col gap-y-2 text-left text-[#EBE5D4] h-fit text-xs pl-4 overflow-y-auto"
        >
            <li>
                維持公會名譽與團隊秩序，是公會中權利最大的靈魂人物，但若公會長行為不檢，經查證屬實處以停權者，「金金財寶」有權以副會長或最早加入公會之會員取代該公會會長職務。若無指定之人選則於會長停權起算之七天後，解散該公會組織。
            </li>
            <li>具有同意或拒絕新會員加入的資格、強制踢除某成員的權利。</li>
            <li>
                會長將是「金金財寶」與各公會直接聯絡的對象，因此請會長務必填寫正確的聯絡方式，例如電話、EMail等。若有異動時可聯繫客服更新、修改個人資料。
            </li>
            <li>會長若要卸任或解散公會，可聯繫客服進行處理。</li>
            <li>超過一個月未上線者，「金金財寶」有權廢除該會長權利。</li>
            <li>
                公會會長領取公會金庫內金幣之後的任何操作與分配皆屬公會會長與會員之間的個人操作，「金金財寶」一概不負責任。
            </li>
        </ul>

        <div
            class="flex items-center gap-2 text-sm text-[rgba(255,248,226,1)] my-4"
        >
            <input type="checkbox" v-model="agreed" id="agreement" />
            <label for="agreement">我已閱讀並同意上述公會權益與規則</label>
        </div>
        <ClubButton
            :disabled="!agreed"
            text="進入公會"
            type="primary"
            size="md"
            @click="agreebtn"
        />
    </div>
</template>
