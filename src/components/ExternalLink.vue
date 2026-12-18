<script setup lang="ts">
import Icon from './Icon.vue'

defineProps<{ href: string }>()
</script>

<template>
    <a :href="href" target="_blank" rel="noopener noreferrer" class="link inline-flex items-center gap-1">
        <slot />
        <Icon name="arrow-up-right" size="sm" />
        <span class="sr-only">(opens in a new tab)</span>
    </a>
</template>
