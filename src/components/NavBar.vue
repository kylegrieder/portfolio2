<script setup lang="ts">
</script>

<template>
    <!-- 2x2 on phones so every target is 44px and nothing wraps alone; one row from sm up. -->
    <nav
        aria-label="Primary"
        class="mx-auto grid w-full max-w-xs grid-cols-2 text-sm uppercase tracking-wide sm:flex sm:max-w-none sm:justify-center sm:gap-x-4"
    >
        <router-link to="/" class="nav-link">Home</router-link>
        <router-link to="/projects" class="nav-link">Projects</router-link>
        <router-link to="/case-studies" class="nav-link">Case Studies</router-link>
        <router-link to="/leadership" class="nav-link">Leadership</router-link>
    </nav>
</template>
