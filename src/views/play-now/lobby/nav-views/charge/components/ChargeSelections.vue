<script setup>
import ChargeSelectionElement from './ChargeSelectionElement.vue';
const props = defineProps({
    data: Array,
    hideBuyBtn: Boolean
});
</script>
<template>
    <div>
        <div
            class="flex flex-row justify-between"
            :style="
                !hideBuyBtn ? {} : { paddingLeft: '20px', paddingRight: '20px' }
            "
        >
            <div class="title p-[1px] px-[20px]">金額</div>
            <div class="title ml-20 px-[30px]">寶幣數量</div>
            <div v-if="!hideBuyBtn" class="title px-[15px]">操作</div>
        </div>
        <div class="mt-2">
            <ChargeSelectionElement
                v-for="(item, index) in props.data"
                v-bind="item"
                :hideBuyBtn="props.hideBuyBtn"
                :style="
                    !hideBuyBtn
                        ? {}
                        : { paddingLeft: '20px', paddingRight: '20px' }
                "
            />
        </div>
    </div>
</template>
<style scoped>
.title {
    display: inline-block;
    background-color: #6d906f;
    color: white;
    border-radius: 100px;
    box-shadow: 0px 2px 0px #cdbb42;
}
</style>
