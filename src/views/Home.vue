<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import Icon from '../components/Icon.vue'
import defaultPhoto from '../assets/images/kyle.grieder.webp'
import angelsGamePhoto from '../assets/images/kyle.grieder_angels_game.webp'
import beardPhoto from '../assets/images/kyle.grieder_beard.webp'

const photos = [
    { src: defaultPhoto, alt: 'Kyle Grieder, headshot' },
    { src: angelsGamePhoto, alt: 'Kyle Grieder at an Angels baseball game' },
    { src: beardPhoto, alt: 'Kyle Grieder, casual photo' }
]

const current = ref(0)
const ROTATE_INTERVAL_MS = 60_000
// People who ask their system for reduced motion start with rotation paused.
const paused = ref(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
// Announce photo changes to screen readers only after the visitor has used the controls.
const interacted = ref(false)
let rotateTimer: ReturnType<typeof setTimeout> | undefined

function step(delta: number) {
    current.value = (current.value + delta + photos.length) % photos.length
}

function scheduleRotate() {
    clearTimeout(rotateTimer)
    if (paused.value) return
    rotateTimer = setTimeout(() => {
        step(1)
        scheduleRotate()
    }, ROTATE_INTERVAL_MS)
}

function go(delta: number) {
    interacted.value = true
    step(delta)
    scheduleRotate()
}

function togglePause() {
    interacted.value = true
    paused.value = !paused.value
    scheduleRotate()
}

onMounted(scheduleRotate)
onUnmounted(() => clearTimeout(rotateTimer))
</script>

<template>
    <div class="mx-auto max-w-3xl space-y-10">
        <section class="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
            <div
                class="flex shrink-0 flex-col items-center gap-2"
                role="group"
                aria-roledescription="carousel"
                aria-label="Photos of Kyle"
            >
                <img
                    :src="photos[current].src"
                    :alt="photos[current].alt"
                    width="720"
                    height="720"
                    class="h-56 w-56 rounded-2xl object-cover sm:h-60 sm:w-60"
                >
                <div class="flex items-center gap-1 text-sm text-neutral-300">
                    <button
                        type="button"
                        aria-label="Previous photo"
                        class="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-neutral-700"
                        @click="go(-1)"
                    ><Icon name="chevron-left" /></button>
                    <span class="min-w-[3.5rem] text-center" :aria-live="interacted ? 'polite' : 'off'">
                        Photo {{ current + 1 }} of {{ photos.length }}
                    </span>
                    <button
                        type="button"
                        aria-label="Next photo"
                        class="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-neutral-700"
                        @click="go(1)"
                    ><Icon name="chevron-right" /></button>
                    <button
                        type="button"
                        :aria-label="paused ? 'Resume automatic photo rotation' : 'Pause automatic photo rotation'"
                        class="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-neutral-700"
                        @click="togglePause"
                    ><Icon :name="paused ? 'play' : 'pause'" /></button>
                </div>
            </div>

            <div class="space-y-4 text-center sm:text-left">
                <h1 class="text-3xl font-semibold sm:text-4xl">Engineering Manager</h1>
                <p class="text-neutral-200">
                    8 years in software, 4 of them leading teams. Lehi, UT, open to remote or LA / Orange County.
                </p>
                <p class="leading-relaxed text-neutral-200">
                    I founded and lead COFI, the 7-engineer team behind Arivo Acceptance's auto-loan originations
                    and funding systems, and I own architecture and delivery for the applications supporting a
                    $650M+ loan portfolio. Outside of work I contribute to open-source projects and build side
                    projects end-to-end.
                </p>
                <p class="leading-relaxed text-neutral-200">
                    I led the team through a turnaround: delivered work per engineer is up 69% and
                    production-escaped bugs per 100 tickets are down 69%.
                    <router-link to="/leadership" class="link">See how it was measured</router-link>.
                </p>
                <div class="flex flex-wrap justify-center gap-3 pt-1 sm:justify-start">
                    <a href="/resume.pdf" download="Kyle_Grieder_Resume.pdf" class="btn-primary">
                        <Icon name="download" />Download resume (PDF)
                    </a>
                    <a href="mailto:kyle.grieder@gmail.com" class="btn-secondary">Email me</a>
                    <a
                        href="https://www.linkedin.com/in/kylegrieder"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn-secondary"
                    >LinkedIn<Icon name="arrow-up-right" size="sm" /><span class="sr-only">(opens in a new tab)</span></a>
                </div>
            </div>
        </section>

        <dl class="grid gap-x-8 gap-y-3 text-neutral-200 sm:grid-cols-[auto_1fr]">
            <dt class="text-neutral-400">Builds with</dt>
            <dd>Go, Vue.js, TypeScript, MySQL, Docker, AWS</dd>
            <dt class="text-neutral-400">AI-assisted development</dt>
            <dd>Claude Code, GitHub Copilot, OpenCode, Gemini CLI</dd>
        </dl>

        <section aria-labelledby="explore-heading">
            <h2 id="explore-heading" class="sr-only">Explore the work</h2>
            <ul class="divide-y divide-neutral-700 border-y border-neutral-700">
                <li>
                    <router-link
                        to="/projects"
                        class="group -mx-2 flex items-center justify-between gap-4 px-2 py-4 transition-colors hover:bg-neutral-700/30"
                    >
                        <span>
                            <span class="block text-lg font-semibold">Projects</span>
                            <span class="block text-neutral-300">
                                Homarr, Dracula Pro for JetBrains, Babyproof and BWC Companies.
                            </span>
                        </span>
                        <Icon name="arrow-right" class="text-neutral-400 transition-colors group-hover:text-neutral-100" />
                    </router-link>
                </li>
                <li>
                    <router-link
                        to="/case-studies"
                        class="group -mx-2 flex items-center justify-between gap-4 px-2 py-4 transition-colors hover:bg-neutral-700/30"
                    >
                        <span>
                            <span class="block text-lg font-semibold">Case Studies</span>
                            <span class="block text-neutral-300">
                                Six systems built at Arivo Acceptance, including a risk engine that cut loan
                                decision time from about an hour to 11 minutes.
                            </span>
                        </span>
                        <Icon name="arrow-right" class="text-neutral-400 transition-colors group-hover:text-neutral-100" />
                    </router-link>
                </li>
                <li>
                    <router-link
                        to="/leadership"
                        class="group -mx-2 flex items-center justify-between gap-4 px-2 py-4 transition-colors hover:bg-neutral-700/30"
                    >
                        <span>
                            <span class="block text-lg font-semibold">Leadership</span>
                            <span class="block text-neutral-300">
                                Founding COFI and growing it to 7 engineers, the product engineering pilot, and
                                every figure with its method.
                            </span>
                        </span>
                        <Icon name="arrow-right" class="text-neutral-400 transition-colors group-hover:text-neutral-100" />
                    </router-link>
                </li>
            </ul>
        </section>
    </div>
</template>
