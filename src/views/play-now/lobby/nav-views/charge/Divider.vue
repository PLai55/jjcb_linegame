<script setup>
import { computed, defineProps } from 'vue';
const props = defineProps({
    text: String,
    color: String
});
const colorStyle = computed(() => {
    return {
        backgroundColor: props.color
    };
});
</script>
<template>
    <div class="Divider-Wrapper">
        <div class="Divider"></div>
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
    background-color: #f5537f;
    padding: 3px 20px;
    border-radius: 100px;
    color: white;
    box-shadow: inset 0px -4px 0 #b55ccb;
    top: 0;
    bottom: 0;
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
}
</style>
