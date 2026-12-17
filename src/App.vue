<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import NavBar from './components/NavBar.vue'
import ExternalLink from './components/ExternalLink.vue'

const route = useRoute()
const mainEl = ref<HTMLElement | null>(null)

function focusMain() {
    mainEl.value?.focus({ preventScroll: true })
}

// Move focus to the page content after navigation so keyboard and screen reader users start there.
watch(() => route.fullPath, async () => {
    await nextTick()
    focusMain()
})
</script>

<template>
    <div class="flex flex-col bg-neutral-800 text-neutral-50 min-h-screen gap-6 p-4 font-qs cursor-default">
        <!-- The router uses hash URLs, so a plain #main anchor would navigate. Focus the element instead. -->
        <a
            href="#/"
            class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-white"
            @click.prevent="focusMain"
        >Skip to content</a>

        <header class="flex flex-col items-center gap-1 text-center">
            <router-link
                to="/"
                class="text-4xl leading-tight transition-colors hover:text-neutral-300 sm:text-5xl"
            >kyle grieder</router-link>
            <NavBar />
        </header>

        <main id="main" ref="mainEl" tabindex="-1" class="w-full flex-1 focus:outline-none">
            <router-view />
        </main>

        <footer class="mx-auto w-full max-w-3xl border-t border-neutral-700 pt-4 text-sm text-neutral-400">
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
