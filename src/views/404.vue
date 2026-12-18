<script setup lang="ts">
import clipMp4 from '../assets/images/404.mp4'
import clipWebm from '../assets/images/404.webm'
import poster from '../assets/images/404-poster.webp'

// Visitors who ask their system for reduced motion see the still frame and the clip never loads or plays.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
</script>

<template>
    <div class="flex flex-col items-center gap-4 py-8 text-center">
        <h1 class="text-6xl font-semibold">404</h1>
        <!-- Decorative: the line below carries the joke, so the clip is hidden from assistive technology. -->
        <video
            class="h-auto w-full max-w-xl rounded-xl"
            :poster="poster"
            :autoplay="!reducedMotion"
            :preload="reducedMotion ? 'none' : 'auto'"
            muted
            loop
            playsinline
            width="940"
            height="400"
            aria-hidden="true"
        >
            <source :src="clipWebm" type="video/webm">
            <source :src="clipMp4" type="video/mp4">
        </video>
        <p class="text-neutral-200">this isn't the page you're looking for...</p>
        <router-link to="/" class="btn-primary">Back to home</router-link>
    </div>
</template>
