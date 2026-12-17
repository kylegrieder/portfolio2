<script setup lang="ts">
// One consistent stroke icon set (20px grid, 2px stroke) so no glyph characters stand in for icons.
const paths = {
    'chevron-left': 'M12.5 4.5 7 10l5.5 5.5',
    'chevron-right': 'M7.5 4.5 13 10l-5.5 5.5',
    'arrow-right': 'M4 10h12m0 0-5-5m5 5-5 5',
    'arrow-up-right': 'M6 14 14 6M7.5 6H14v6.5',
    'download': 'M10 3v9m0 0-3.5-3.5M10 12l3.5-3.5M4 16h12',
    'check': 'M4 10.5 8 14.5 16 5.5',
    'expand': 'M12 4h4v4M8 16H4v-4M16 4l-5 5M4 16l5-5',
    'close': 'M5 5l10 10M15 5 5 15',
    'pause': 'M7 4v12M13 4v12',
    'play': 'M6.5 4.5 15.5 10l-9 5.5z'
} as const

withDefaults(defineProps<{
    name: keyof typeof paths
    size?: 'sm' | 'md'
}>(), { size: 'md' })
</script>

<template>
    <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class="shrink-0"
        :class="size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'"
    >
        <path :d="paths[name]" />
    </svg>
</template>
