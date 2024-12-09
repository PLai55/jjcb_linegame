<script setup>
import { RouterLink, RouterView } from 'vue-router';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Logo from '../components/Logo';
</script>

<template>
    <Header />
    <RouterLink to="/login">
        <!-- HomeView -->
        <RouterView />
    </RouterLink>
    <Footer />
    <Logo />
</template>
