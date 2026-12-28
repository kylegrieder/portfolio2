<script setup lang="ts">
import { ref } from 'vue'
import disneyland from '../assets/images/dl.webp'
import adventure from '../assets/images/dca.webp'
import disneylandNear from '../assets/images/dl-near.webp'
import adventureNear from '../assets/images/dca-near.webp'

const parks = [
    { name: 'Disneyland', overview: disneyland, detail: disneylandNear },
    { name: 'California Adventure', overview: adventure, detail: adventureNear }
]
const park = ref(parks[0])
const closeUp = ref(false)
</script>

<template>
    <figure>
        <div class="overflow-hidden rounded-xl bg-black">
            <div class="flex" role="group" aria-label="Choose a park to preview">
                <button
                    v-for="option in parks" :key="option.name"
                    type="button"
                    class="min-h-[44px] flex-1 px-1 text-sm font-bold focus-visible:!outline-offset-[-4px]"
                    :class="park.name === option.name ? 'bg-orange-100 text-black' : 'text-neutral-200 hover:bg-neutral-800'"
                    :aria-pressed="park.name === option.name"
                    @click="park = option"
                >{{ option.name }}</button>
            </div>
            <div class="relative">
                <img
                    :src="closeUp ? park.detail : park.overview"
                    :alt="park.name + (closeUp ? ' close-up' : ' overview') + ' in The Conductor’s 3D map'"
                    width="640" height="360" class="w-full"
                />
                <button
                    type="button"
                    class="absolute bottom-3 right-3 min-h-[44px] rounded-full border border-white/40 bg-black/90 px-4 text-sm font-bold hover:bg-black"
                    @click="closeUp = !closeUp"
                >{{ closeUp ? '− Zoom out' : '+ Zoom in' }}</button>
            </div>
        </div>
        <figcaption class="mt-2 text-sm text-neutral-300">
            Snapshot · Waits via ThemeParks.wiki · <a href="https://www.openstreetmap.org/copyright" class="underline">© OpenStreetMap contributors</a>
        </figcaption>
    </figure>
</template>
