<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
    label: string
    headline: string
    before: number
    now: number
    beforeText: string
    nowText: string
    max?: number
    note?: string
}>()

const scale = computed(() => props.max ?? Math.max(props.before, props.now))
const width = (value: number) => `${scale.value > 0 ? Math.min((value / scale.value) * 100, 100) : 0}%`
</script>

<template>
    <div class="card space-y-3">
        <div>
            <div class="text-2xl font-semibold">{{ headline }}</div>
            <div class="text-sm text-neutral-300">{{ label }}</div>
        </div>
        <div class="space-y-1.5 text-xs text-neutral-400">
            <div class="flex items-center gap-2">
                <span class="w-11 shrink-0">Before</span>
                <div class="h-2 flex-1 rounded bg-neutral-800" aria-hidden="true">
                    <div class="h-full rounded bg-neutral-500" :style="{ width: width(before) }"></div>
                </div>
                <span class="w-24 shrink-0 text-right text-neutral-200">{{ beforeText }}</span>
            </div>
            <div class="flex items-center gap-2">
                <span class="w-11 shrink-0">Now</span>
                <div class="h-2 flex-1 rounded bg-neutral-800" aria-hidden="true">
                    <div class="h-full rounded bg-blue-500" :style="{ width: width(now) }"></div>
                </div>
                <span class="w-24 shrink-0 text-right text-neutral-200">{{ nowText }}</span>
            </div>
        </div>
        <p v-if="note" class="text-xs text-neutral-500">{{ note }}</p>
    </div>
</template>
