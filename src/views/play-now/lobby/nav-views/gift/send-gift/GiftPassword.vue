<script setup>
import InputSideLabel from '@/components/data-entry/InputSideLabel.vue';
import { ref } from 'vue';
import GenericBtn from '@/components/data-entry/buttons/GenericBtn.vue';
import GiftPasswordChange from './GiftPasswordChange.vue';
import GiftPasswordForgot from './GiftPasswordForgot.vue';
import GiftPasswordClose from './GiftPasswordClose.vue';

const props = defineProps({
    activeTabProp: Number
});
</script>

<template>
    <GiftPasswordChange v-if="activeTabProp === 0" />
    <GiftPasswordForgot v-else-if="activeTabProp === 1" />
    <GiftPasswordClose v-else-if="activeTabProp === 2" />
</template>

<style scoped>
.title {
    position: relative;
    &::after {
        content: '';
        position: absolute;
        display: block;
        width: 100%;
        height: 1.5px;
        bottom: 0;
        background-color: #fff;
    }
}

input {
    flex: 1 1 60%;
    background-color: #522b33;
    border-radius: 5px;
    padding: 10px 20px;
    color: #fff;
    width: 100%;
    outline: 1px solid #80496a;
    text-align: center;
    &::placeholder {
        color: #a87286;
    }
}

.element {
    display: flex;
    padding-left: 30px;
    padding-right: 30px;
    align-items: center;
    /* 第一個div靠左 */
    & > div:nth-child(1) {
        flex: 1 1 20%;
        text-align: left;
    }
    /* 第二個div（底下沒有子物件的話）直接做成框 */
    & > div:nth-child(2):not(:has(*)) {
        background-color: #522b33;
        border-radius: 5px;
        padding: 10px 20px;
    }
    /* 第二個div */
    & > div:nth-child(2) {
        flex: 1 1 60%;
    }
}
</style>
