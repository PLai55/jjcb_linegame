<script setup>
import { ref } from 'vue';

const records = ref([]);

const clearRecord = () => {
    localStorage.removeItem('gameRecord');
};
</script>
<template></template>
