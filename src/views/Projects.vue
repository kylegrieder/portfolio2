<script setup lang="ts">
import DraculaThemeViewer from '../components/DraculaThemeViewer.vue'
import ExternalLink from '../components/ExternalLink.vue'

interface ProjectLink {
    label: string
    href: string
}

interface Project {
    name: string
    role: string
    stack: string
    description: string
    details?: string
    note?: string
    embed?: { title: string; src: string }
    preview?: 'dracula' | 'babyproof'
    links: ProjectLink[]
    contact?: ProjectLink
}

const projects: Project[] = [
    {
        name: 'The Conductor',
        role: 'Creator',
        stack: '3D mapping, live data, forecasting',
        description: 'I built an interactive 3D map of Disneyland Resort that shows live ride wait times. ' +
            'Scrub through the past 24 hours or look ahead to see projected waits for the rest of the day.',
        embed: {
            title: 'A tiny pixel-art Disneyland Resort, lit for the time of day in Anaheim',
            src: 'https://disneyland.kyleg.net/mini/'
        },
        links: [
            { label: 'Open live map', href: 'https://disneyland.kyleg.net/' },
            { label: 'GitHub repo', href: 'https://github.com/kylegrieder/the-conductor' }
        ],
        contact: {
            label: 'Want one for your venue?',
            href: 'mailto:kyle.grieder@gmail.com?subject=A%20live%20map%20for%20my%20venue'
        }
    },
    {
        name: 'Homarr',
        role: 'Open-source contributor',
        stack: 'TypeScript, Next.js, tRPC',
        description: 'Contributed to Homarr, a self-hosted dashboard with 4.4k+ GitHub stars: added a ' +
            'Speedtest Tracker integration and an OS-level auto theme mode, including a dark-mode fix for ' +
            'the system resource charts.',
        links: [
            { label: 'Repo', href: 'https://github.com/homarr-labs/homarr' },
            { label: 'PR #5363: Speedtest Tracker', href: 'https://github.com/homarr-labs/homarr/pull/5363' },
            { label: 'PR #5492: Auto theme mode', href: 'https://github.com/homarr-labs/homarr/pull/5492' },
            { label: 'PR #7822: Responsive Speedtest layouts and advanced view', href: 'https://github.com/homarr-labs/homarr/pull/7822' },
            { label: 'PR #7853: Sequential Speedtest requests', href: 'https://github.com/homarr-labs/homarr/pull/7853' },
            { label: 'PR #7881: Full-size DNS hole controls', href: 'https://github.com/homarr-labs/homarr/pull/7881' }
        ]
    },
    {
        name: 'Dracula Pro (JetBrains)',
        role: 'Contributor, Dracula Team',
        stack: 'JetBrains Theming API',
        description: 'Theme design and the original Dracula palette are by the Dracula Team. My contribution was ' +
            'porting all 7 official variants (Pro, Blade, Buffy, Lincoln, Morbius, Van Helsing, and Alucard) to ' +
            'JetBrains\' theming API and building support for JetBrains\' new Islands UI style. The free ' +
            'edition of Dracula has 23k+ GitHub stars.',
        details: 'The viewer below shows six of the variants: Blade, Buffy, Lincoln, Morbius, Van Helsing and ' +
            'Alucard.',
        note: 'The Pro repo is private and commercial, so it isn\'t linkable here. These screenshots are real ' +
            'captures of the port running in JetBrains IDEs.',
        preview: 'dracula',
        links: [
            { label: 'Dracula Pro', href: 'https://draculatheme.com/pro' }
        ]
    },
    {
        name: 'Babyproof: Crib Defense',
        preview: 'babyproof',
        role: 'Solo developer and designer, McGriffin Games',
        stack: 'Godot 4, GDScript',
        description: 'A 2D bullet heaven crossed with tower defense: a sleep-deprived parent auto-attacks ' +
            'waves of household pests, slips out between waves to gather materials, and builds walls, traps ' +
            'and turrets around the crib that copy their own weapons.',
        details: 'Built on a deterministic fixed-tick simulation with data-driven content, tested with GUT and ' +
            'a headless bot-driven balance harness. Designed and built by me using AI coding tools. ' +
            'Currently in beta testing on iOS through TestFlight; not yet released.',
        links: [
            { label: 'Website', href: 'https://mcgriffin.games/babyproof/' },
            { label: 'Join the TestFlight beta', href: 'https://testflight.apple.com/join/UYw6HKnU' }
        ]
    },
    {
        name: 'BWC Companies',
        role: 'Sole developer',
        stack: 'Webflow, custom JavaScript',
        description: 'Full marketing site build from Figma handoff to launch, including custom interactions ' +
            'beyond Webflow\'s stock components.',
        links: [
            { label: 'Visit site', href: 'https://bwccompanies.com' }
        ]
    }
]
</script>

<template>
    <div class="mx-auto max-w-3xl space-y-6">
        <h1 class="section-title">Projects</h1>

        <article v-for="project in projects" :key="project.name" class="card space-y-3">
            <header>
                <h2 class="text-xl font-semibold">{{ project.name }}</h2>
                <p class="text-sm text-neutral-400">{{ project.role }} · {{ project.stack }}</p>
            </header>
            <p class="max-w-[65ch] leading-relaxed text-neutral-200">{{ project.description }}</p>
            <p v-if="project.details" class="max-w-[65ch] leading-relaxed text-neutral-300">{{ project.details }}</p>
            <p v-if="project.note" class="max-w-[65ch] text-sm leading-relaxed text-neutral-400">{{ project.note }}</p>
            <iframe
                v-if="project.embed"
                :src="project.embed.src"
                :title="project.embed.title"
                loading="lazy"
                class="block aspect-[16/10] w-full rounded-xl border-0 bg-neutral-800"
            />
            <DraculaThemeViewer v-if="project.preview === 'dracula'" />
            <figure v-else-if="project.preview === 'babyproof'">
                <img
                    class="w-full rounded-xl"
                    src="../assets/images/babyproof-nursery.jpg"
                    width="1280" height="720" loading="lazy" decoding="async"
                    alt="A parent defends a fortified crib as pests swarm the Nursery in Babyproof."
                />
                <figcaption class="mt-2 text-sm text-neutral-300">The Nursery · Wave 10 of 10</figcaption>
            </figure>
            <ul class="flex flex-wrap gap-x-5">
                <li v-for="link in project.links" :key="link.href">
                    <ExternalLink :href="link.href" class="min-h-[44px]">{{ link.label }}</ExternalLink>
                </li>
                <li v-if="project.contact">
                    <a :href="project.contact.href" class="link inline-flex min-h-[44px] items-center">{{ project.contact.label }}</a>
                </li>
            </ul>
        </article>
    </div>
</template>
