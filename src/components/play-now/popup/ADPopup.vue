<script setup>
import BasePopup from './BasePopup.vue';
import ClubButton from '@/components/data-entry/buttons/ClubButton.vue';
import { ADInfo } from '@/api/ADList';
import constant from '@/utils/constant';
import ADDemoImage from '@/assets/images/play-now/AD/AD-demo-image.webp';
import { onMounted, ref } from 'vue';
const isOpen = defineModel();
const AD = ref([]);
const getADInfo = async () => {
    try {
        const result = await ADInfo();
        const { code, data } = result.data;
        if (code === constant.ResponseCode.Success) {
            AD.value = data;
        }
    } catch (err) {
        console.error(err);
    }
};

onMounted(async () => {
    await getADInfo();
});
</script>
<template>
    <BasePopup
        v-model="isOpen"
        :with-close-UI="true"
        :isIncludedbgImage="false"
    >
        <template #content>
            <div class="mt-[100px] mx-auto flex flex-col gap-y-5">
                <div>
                    <img :src="ADDemoImage" alt="" />
                </div>
                <div class="w-full">
                    <button class="go-see-more-btn">前往活動</button>
                </div>
            </div>
        </template>
    </BasePopup>
</template>
<style scoped>
.go-see-more-btn {
    color: #fff; /* 白色文字 */
    font-weight: 900;
    text-shadow:
        -1px -1px 0 #ff6600,
        1px -1px 0 #ff6600,
        -1px 1px 0 #ff6600,
        1px 1px 0 #ff6600; /* 四向描邊 */
    width: 150px;
    padding: 15px 30px;
    display: block;
    margin: 0 auto;
    border-radius: 100px;
    color: white;
    background-image: linear-gradient(to right, #ff7902, #fd5c00, #ff4602);
    position: relative;
    &::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        border-radius: 100px;
        width: 100%;
        height: 100%;
        border: 3px solid #fff;
    }
}
</style>
