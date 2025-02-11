<template>
    <img :src="iconSrc" alt="Line圖示" />
</template>

<script>
import icon from '@/assets/images/play-now/icon-login-line.png';

export default {
    props: {
        iconSrc: {
            type: String,
            default: icon
        }
    }
};
</script>
