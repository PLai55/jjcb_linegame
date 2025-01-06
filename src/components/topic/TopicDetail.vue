<script setup>
import { useRoute } from 'vue-router';

const route = useRoute();
</script>
<template>
    <section class="w-2/3 pt-[200px]">{{ route.params.id }}</section>
</template>
