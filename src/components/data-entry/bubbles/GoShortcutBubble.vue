<script setup>
const goShortcut = () => {
    // 寫入將 currentUrl 加入到快捷鍵的邏輯
    if (window.navigator && window.navigator.msSaveOrOpenBlob) {
        // For Internet Explorer
        window.navigator.msSaveOrOpenBlob(
            new Blob([currentUrl], { type: 'text/plain' }),
            'shortcut.url'
        );
    } else {
        // For other browsers
        const link = document.createElement('a');
        link.href = currentUrl;
        link.setAttribute('download', 'shortcut.url');
        link.click();
    }
};
</script>

<template>
    <div
        class="go-shortcut w-[60px] h-[70px] absolute left-[2px] top-[37%] z-50 rounded-[32px] hover:cursor-pointer"
        @click="goShortcut"
    >
        <img
            src="@/assets/images/play-now/icon-go-shortcut.png"
            alt=""
            class="w-full h-full"
        />
    </div>
</template>
