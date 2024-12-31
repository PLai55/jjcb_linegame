<script setup>
const props = defineProps({
    imageH5: String,
    image: String,
    name: String,
    startTime: String,
    endTime: String,
    content: String
});
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
</script>

<template>
    <div class="p-2 relative">
        <div class="card">
            <div class="img-wrapper">
                <img :src="apiBaseUrl + '/file/' + imageH5" :alt="name" />
                <div class="mask"></div>
            </div>
            <div class="promotion-text">
                <h4 class="title">{{ name }}</h4>
                <p class="time">{{ startTime }} ~ {{ endTime }}</p>
            </div>
        </div>
        <div class="text" v-html="content"></div>
    </div>
</template>

<style scoped>
:deep(h4) {
    color: #efe5cb;
    text-shadow: none;
    font-size: 18px;
}
:deep(h6) {
    color: #ffffff;
    text-shadow: none;
    font-size: 12px;
    font-weight: 400;
}
.text {
    text-align: left;
    color: #ffffff;
    font-size: 12px;
    font-weight: 400;
}
.card {
    background-color: rgba(0, 27, 59, 0.3);
    height: 160px;
    display: flex;
    align-items: center;
    justify-content: center;

    border-radius: 12px;
    overflow: hidden;
    margin-bottom: 16px;
    position: relative;

    .promotion-text {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        display: flex;
        flex-direction: column;
        padding-left: 7px;
        z-index: 1;

        .title {
            color: #ffffff;
            font-size: 18px;
            font-weight: 800;
            text-shadow: none;
            text-align: left;
            line-height: 1;
            margin: 0;
            bottom: 0;
            left: 0;
        }

        .time {
            font-size: 12px;
            line-height: 1;
            font-weight: 400;
            color: #f4b63f;
            text-align: left;
            bottom: 0;
            left: 0;
        }
    }

    .img-wrapper {
        width: 100%;
        height: auto;
        max-width: 468px;
        max-height: 234px;
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        position: absolute;
        top: 0;
        left: 0;

        .mask {
            content: '';
            width: 100%;
            height: 100%;
            background-image: linear-gradient(
                rgba(0, 0, 0, 0) 70%,
                #000000 100%
            );
            background-size: 100% 100%;
            position: absolute;
            bottom: 0;
            left: 0;
            z-index: 0;
        }

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }
}
</style>
