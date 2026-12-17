<script setup lang="ts">
import { ref, computed, watch, nextTick, onUnmounted } from 'vue'
import Icon from './Icon.vue'

const screenshots = import.meta.glob('../assets/images/jetbrains_theme_screenshots/*.webp', {
    eager: true,
    import: 'default'
}) as Record<string, string>

function screenshotUrl(language: string, variant: string): string {
    const entry = Object.entries(screenshots).find(([path]) => path.endsWith(`/${language}_${variant}.webp`))
    return entry ? entry[1] : ''
}

const SHOT_WIDTH = 1800
const SHOT_HEIGHT = 1361

const variants = [
    { key: 'blade', label: 'Blade' },
    { key: 'buffy', label: 'Buffy' },
    { key: 'lincoln', label: 'Lincoln' },
    { key: 'morbius', label: 'Morbius' },
    { key: 'van-helsing', label: 'Van Helsing' },
    { key: 'alucard', label: 'Alucard' }
]

const languages = [
    { key: 'vue', label: 'Vue' },
    { key: 'ts', label: 'TypeScript' },
    { key: 'go', label: 'Go' },
    { key: 'sql', label: 'SQL' },
    { key: 'dockerfile', label: 'Dockerfile' }
]

const selectedVariant = ref(variants[0].key)
const selectedLanguage = ref(languages[0].key)

const currentScreenshot = computed(() => screenshotUrl(selectedLanguage.value, selectedVariant.value))
const altText = computed(() => {
    const variant = variants.find((v) => v.key === selectedVariant.value)?.label ?? ''
    const language = languages.find((l) => l.key === selectedLanguage.value)?.label ?? ''
    return `${variant} variant of the Dracula Pro theme in JetBrains, showing ${language} code`
})

// Each screenshot is a separate file, so dim the current one while the next loads and
// warm the cache when a toggle is hovered or focused.
const loading = ref(false)
watch(currentScreenshot, (next, previous) => {
    if (next !== previous) loading.value = true
})

function preload(language: string, variant: string) {
    const url = screenshotUrl(language, variant)
    if (url) new Image().src = url
}

const lightboxOpen = ref(false)
const triggerEl = ref<HTMLButtonElement | null>(null)
const closeEl = ref<HTMLButtonElement | null>(null)
const scrollEl = ref<HTMLElement | null>(null)

function onKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') closeLightbox()
}

async function openLightbox() {
    lightboxOpen.value = true
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeydown)
    await nextTick()
    closeEl.value?.focus()
}

function closeLightbox() {
    if (!lightboxOpen.value) return
    lightboxOpen.value = false
    document.body.style.overflow = ''
    window.removeEventListener('keydown', onKeydown)
    triggerEl.value?.focus()
}

// The dialog has two focusable elements (close button, scrollable image); keep Tab inside them.
function trapTab(e: KeyboardEvent) {
    const items = [closeEl.value, scrollEl.value].filter((el): el is HTMLElement => el !== null)
    if (items.length === 0) return
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
    }
}

onUnmounted(() => {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
    <div class="space-y-4">
        <div class="space-y-2">
            <div role="group" aria-labelledby="viewer-variant-label" class="flex flex-wrap items-center gap-2">
                <span id="viewer-variant-label" class="w-full text-sm text-neutral-300 sm:w-28">Theme variant</span>
                <button
                    v-for="variant in variants"
                    :key="variant.key"
                    type="button"
                    class="toggle"
                    :aria-pressed="selectedVariant === variant.key"
                    @click="selectedVariant = variant.key"
                    @mouseenter="preload(selectedLanguage, variant.key)"
                    @focus="preload(selectedLanguage, variant.key)"
                >
                    <Icon v-if="selectedVariant === variant.key" name="check" size="sm" />{{ variant.label }}
                </button>
            </div>
            <div role="group" aria-labelledby="viewer-language-label" class="flex flex-wrap items-center gap-2">
                <span id="viewer-language-label" class="w-full text-sm text-neutral-300 sm:w-28">Language</span>
                <button
                    v-for="language in languages"
                    :key="language.key"
                    type="button"
                    class="toggle"
                    :aria-pressed="selectedLanguage === language.key"
                    @click="selectedLanguage = language.key"
                    @mouseenter="preload(language.key, selectedVariant)"
                    @focus="preload(language.key, selectedVariant)"
                >
                    <Icon v-if="selectedLanguage === language.key" name="check" size="sm" />{{ language.label }}
                </button>
            </div>
        </div>

        <button
            ref="triggerEl"
            type="button"
            class="group relative block w-full cursor-zoom-in rounded-lg"
            @click="openLightbox"
        >
            <img
                :src="currentScreenshot"
                :alt="altText"
                :width="SHOT_WIDTH"
                :height="SHOT_HEIGHT"
                class="h-auto w-full rounded-lg border border-neutral-700 transition-opacity"
                :class="loading ? 'opacity-60' : ''"
                :aria-busy="loading"
                @load="loading = false"
            >
            <span
                class="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-full bg-neutral-900/85 px-3 py-1.5 text-sm text-neutral-100"
            >
                <Icon name="expand" size="sm" />Enlarge
            </span>
        </button>

        <Teleport to="body">
            <div
                v-if="lightboxOpen"
                role="dialog"
                aria-modal="true"
                aria-label="Enlarged screenshot"
                class="fixed inset-0 z-50 flex flex-col bg-black/95 font-qs"
                @keydown.tab="trapTab"
            >
                <div class="flex items-center justify-between gap-4 px-4 pt-2">
                    <p class="text-sm text-neutral-300 md:invisible">Scroll to pan and read the code.</p>
                    <button
                        ref="closeEl"
                        type="button"
                        aria-label="Close enlarged screenshot"
                        class="inline-flex h-11 w-11 items-center justify-center rounded-full text-neutral-100 transition-colors hover:bg-neutral-700"
                        @click="closeLightbox"
                    ><Icon name="close" /></button>
                </div>
                <div
                    ref="scrollEl"
                    tabindex="0"
                    role="region"
                    aria-label="Screenshot, scrollable"
                    class="flex min-h-0 flex-1 cursor-zoom-out overflow-auto p-4 pt-2"
                    @click.self="closeLightbox"
                >
                    <img
                        :src="currentScreenshot"
                        :alt="altText"
                        :width="SHOT_WIDTH"
                        :height="SHOT_HEIGHT"
                        class="m-auto w-[1100px] max-w-none shrink-0 cursor-auto rounded-lg md:h-full md:w-full md:shrink md:object-contain"
                    >
                </div>
            </div>
        </Teleport>
    </div>
</template>
