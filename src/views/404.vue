<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Icon from '../components/Icon.vue'
import clipMp4 from '../assets/images/404.mp4'
import clipWebm from '../assets/images/404.webm'
import poster from '../assets/images/404-poster.webp'

// Visitors who ask their system for reduced motion see the still frame and can start the clip themselves.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const video = ref<HTMLVideoElement | null>(null)
const playing = ref(!reducedMotion)

onMounted(() => {
    if (reducedMotion) return
    // If the browser blocks autoplay or can't decode the clip, show the Play state instead of a wrong Pause button.
    video.value?.play().catch(() => {
        playing.value = false
    })
})

function toggle() {
    const el = video.value
    if (!el) return
    if (el.paused) el.play().catch(() => { playing.value = false })
    else el.pause()
}
</script>

<template>
    <div class="flex flex-col items-center gap-4 py-8 text-center">
        <h1 class="text-6xl font-semibold">404</h1>
        <!-- Decorative: the line below carries the joke, so the clip is hidden from assistive technology. -->
        <video
            ref="video"
            class="h-auto w-full max-w-xl rounded-xl"
            :poster="poster"
            :autoplay="!reducedMotion"
            muted
            loop
            playsinline
            preload="auto"
            width="940"
            height="400"
            aria-hidden="true"
            @play="playing = true"
            @pause="playing = false"
        >
            <source :src="clipWebm" type="video/webm">
            <source :src="clipMp4" type="video/mp4">
        </video>
        <button type="button" class="btn-secondary" @click="toggle">
            <Icon :name="playing ? 'pause' : 'play'" size="sm" />
            {{ playing ? 'Pause animation' : 'Play animation' }}
        </button>
        <p class="text-neutral-200">this isn't the page you're looking for...</p>
        <router-link to="/" class="btn-primary">Back to home</router-link>
    </div>
</template>
