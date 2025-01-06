<template>
    <div class="Divider-Wrapper">
        <div class="Divider"></div>
    </div>
</template>
<style scoped>
.Divider-Wrapper {
    position: relative;
    display: block;
    width: 100%;
    left: 0;
    margin-bottom: 2px;
    margin-top: 20px;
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
