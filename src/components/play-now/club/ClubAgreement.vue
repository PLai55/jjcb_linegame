<script setup>
import { agreerights } from '@/api/club';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { hideLoading, showLoading } from '@/components/feedback/loadingService';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { isSoundsOpen, normalBtnSound, setSound } from '@/utils/soundsManager';
import { defineAsyncComponent, inject, markRaw, ref } from 'vue';

const popupManager = inject('popupManager');
const { navigateToPage, setReturnable } = popupManager;
const userInfoStore = useUserInfoStore();
const { hasClub } = storeToRefs(useUserInfoStore());
const agreed = ref(false);

const agreebtn = async () => {
    setSound(normalBtnSound, isSoundsOpen);
    if (!agreed.value) {
        return;
    }
    showLoading();
    try {
        await agreerights();
        await userInfoStore.updateUserInformation();
        navigateToPage(
            {
                icon: 'club',
                text: '公會',
                content: markRaw(
                    defineAsyncComponent(
                        () => import('@/components/play-now/club/ClubIndex.vue')
                    )
                ),
                title: ['我的公會', '全部公會', '公會說明'],
                defaultActiveIndex: hasClub.value ? 0 : 1,
                vip: 0
            },
            true
        );
    } catch (error) {
        console.error('俱樂部權益送出失敗', error);
    } finally {
        hideLoading();
    }
};
</script>
<template>
    <div
        class="px-6 max-h-[80dvh] overflow-y-auto pb-20 text-[#666666] font-blod"
    >
        <div class="gradient-divider-text mb-6 mt-2">
            <span
                class="text-[#513225] bg-gradient-to-r from-[#FBF7F200] via-[#FFD889] to-[#FCF8F400] py-1.5 px-6 rounded-full inset-shadow-custom font-black text-[20px] w-[40%] inline-block"
            >
                公會權益
            </span>
        </div>
        <div class="text-[#666666] text-[14px] text-left mb-2">
            公會長的權利與義務
        </div>
        <ul
            class="list-decimal flex flex-col gap-y-2 text-left h-fit text-[14px] pl-4 overflow-y-auto"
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
            class="flex items-center gap-2 text-sm text-[#666666] mt-4 mb-12 relative"
        >
            <div
                class="aggreement-checkbox w-5 h-5 border border-[#666666] absolute z-0 after:content-[''] after:absolute after:bottom-[10%] after:left-[45%] after:z-[5] after:h-[23px] after:w-[10px] after:rotate-45 after:bg-transparent after:border-r-[3px] after:border-b-[3px] after:border-[#00bc58]"
                :class="{ 'after:hidden': !agreed, 'after:visible': agreed }"
            ></div>
            <input
                type="checkbox"
                v-model="agreed"
                id="agreement"
                class="mr-1 relative z-1 w-5 h-5 opacity-0"
            />
            <label for="agreement">我已閱讀並同意上述公會權益與規則</label>
        </div>
        <ClubButton
            :disabled="!agreed"
            text="開啟公會UI"
            :type="agreed ? 'confirm' : 'disabled'"
            size="md"
            @click="agreebtn"
        />
    </div>
</template>
