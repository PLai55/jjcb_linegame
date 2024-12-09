<template>
    <main class="p-0 top-0 w-full mt-[88px] relative z-0">
        <div
            class="main-img w-[35%] h-full relative mx-auto my-0 bg-cover bg-no-repeat bg-center -z-10"
        ></div>
    </main>
</template>

<style scoped>
main {
    height: calc(100% - 88px - 150px);
    background-image: linear-gradient(
        to bottom,
        rgba(22, 17, 29, 0.64),
        rgba(22, 17, 29, 1)
    );
    background-size: 100% 100%;

    .main-img {
        background-image: url(@/assets/images/home/main-img.jpg);
        background-position: center center;
    }
}

@media screen and (max-width: 1079px) {
    main {
        .main-img {
            width: 100%;
        }
    }
}
</style>
