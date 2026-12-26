<script setup lang="ts">
import { ref } from 'vue'
import NavBar from './components/NavBar.vue'
import ExternalLink from './components/ExternalLink.vue'

const mainEl = ref<HTMLElement | null>(null)

function focusMain() {
    mainEl.value?.focus({ preventScroll: true })
}
</script>

<template>
    <div class="frame">
        <!-- Focus the element directly so following the link doesn't add a #main fragment to the URL. -->
        <a
            href="#main"
            class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-white"
            @click.prevent="focusMain"
        >Skip to content</a>

        <NavBar />

        <main id="main" ref="mainEl" tabindex="-1" class="w-full flex-1 focus:outline-none">
            <router-view />
        </main>

        <footer class="contact">
            <h2>Get in touch<span>.</span></h2>
            <ul class="flex flex-wrap items-center gap-x-6 gap-y-0">
                <li>
                    <a
                        href="/resume.pdf"
                        download="Kyle_Grieder_Resume.pdf"
                        class="link inline-flex min-h-[44px] items-center"
                    >Resume (PDF)</a>
                </li>
                <li>
                    <a href="mailto:kyle.grieder@gmail.com" class="link inline-flex min-h-[44px] items-center">
                        kyle.grieder@gmail.com
                    </a>
                </li>
                <li><ExternalLink href="https://www.linkedin.com/in/kylegrieder" class="min-h-[44px]">LinkedIn</ExternalLink></li>
                <li><ExternalLink href="https://github.com/kylegrieder" class="min-h-[44px]">GitHub</ExternalLink></li>
                <li><ExternalLink href="https://twitter.com/kylegrieder_" class="min-h-[44px]">Twitter</ExternalLink></li>
                <li><ExternalLink href="https://instagram.com/kylegrieder" class="min-h-[44px]">Instagram</ExternalLink></li>
            </ul>
        </footer>
    </div>
</template>
