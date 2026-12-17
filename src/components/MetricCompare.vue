<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
    label: string
    headline: string
    // null means the figure was not tracked: no bar is drawn.
    before: number | null
    now: number
    beforeText: string
    nowText: string
    max?: number
    note?: string
    cohort?: string
    period?: string
}>()

const scale = computed(() => props.max ?? Math.max(props.before ?? 0, props.now))
const width = (value: number | null) =>
    value === null || scale.value <= 0 ? '0%' : `${Math.min((value / scale.value) * 100, 100)}%`
</script>

<template>
    <div class="card space-y-3">
        <div>
            <p class="text-2xl font-semibold">{{ headline }}</p>
            <h3 class="text-base text-neutral-200">{{ label }}</h3>
            <p v-if="cohort" class="text-sm text-neutral-400">{{ cohort }}</p>
        </div>
        <div class="space-y-2 text-sm text-neutral-300">
            <div class="flex items-center gap-2">
                <span class="w-14 shrink-0">Before</span>
                <div class="h-2 flex-1 rounded bg-neutral-800" aria-hidden="true">
                    <div class="h-full rounded bg-neutral-500" :style="{ width: width(before) }"></div>
                </div>
                <span class="w-24 shrink-0 text-right text-neutral-100">{{ beforeText }}</span>
            </div>
            <div class="flex items-center gap-2">
                <span class="w-14 shrink-0">Now</span>
                <div class="h-2 flex-1 rounded bg-neutral-800" aria-hidden="true">
                    <div class="h-full rounded bg-blue-500" :style="{ width: width(now) }"></div>
                </div>
                <span class="w-24 shrink-0 text-right text-neutral-100">{{ nowText }}</span>
            </div>
        </div>
        <p v-if="period" class="text-sm text-neutral-400">{{ period }}</p>
        <p v-if="note" class="text-sm text-neutral-400">{{ note }}</p>
    </div>
</template>
