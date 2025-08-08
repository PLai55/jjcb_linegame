<script setup>
import { computed } from 'vue';
import dividerTitleBg from '@/assets/images/play-now/divider-title-bg.png';
const props = defineProps({
    text: String,
    color: String,
    isNewStyleTitle: {
        type: Boolean
    }
});
const colorStyle = computed(() => {
    return {
        backgroundColor: props.color
    };
});
</script>
<template>
    <div class="Divider-Wrapper">
        <div class="Divider">
            <img
                v-if="isNewStyleTitle"
                :src="dividerTitleBg"
                alt="彈窗標頭背景圖片"
            />
        </div>
        <span class="Label" :style="colorStyle">{{ props.text }}</span>
    </div>
</template>
<style scoped>
.Divider-Wrapper {
    position: relative;
    display: block;
    width: 80%;
    left: 50%;
    transform: translateX(-50%);
    margin-bottom: 20px;
    margin-top: 20px;
}
.Label {
    position: relative;
    display: inline-block;
    padding: 3px 20px;
    border-radius: 100px;
    color: white;
    top: 0;
    bottom: 0;
    z-index: 1;
}
.Divider {
    position: absolute;
    display: block;
    top: 50%;
    transform: translateY(-50%);
    height: 1px;
    width: 100%;
    background-image: linear-gradient(
        to right,
        rgba(255, 255, 255, 0),
        #e2a76b,
        rgba(255, 255, 255, 0)
    );

    img {
        position: absolute;
        width: 130px;
        height: 30px;
        bottom: 50%;
        left: 50%;
        transform: translate(-50%, 50%);
        z-index: 0;
    }
}
</style>
