<script setup lang="ts">
import ExternalLink from '../components/ExternalLink.vue'

interface CaseStudy {
    name: string
    role?: string
    problem: string
    approach: string
    outcome: string
}

const caseStudies: CaseStudy[] = [
    {
        name: 'Loan Risk Calculation Engine',
        role: 'Built as a team lead',
        problem: 'Arivo needed risk scoring that could keep up as its models changed, without a code change each time.',
        approach: 'Set up the service and wrote its first risk logic, using a config-driven design that stores the ' +
            'risk model as data.',
        outcome: 'Risk models could be updated through configuration instead of code changes.'
    },
    {
        name: 'Loan Origination System',
        role: 'Built as a team lead',
        problem: 'Arivo was already originating loans but needed its own origination platform to support growth.',
        approach: 'Was a major contributor to the new in-house platform, including credit bureau integration work ' +
            'and dealer-management tooling.',
        outcome: 'Helped deliver the platform Arivo\'s originations still run on today.'
    },
    {
        name: 'Dealer Loan Structuring Portal',
        role: 'Built as a team lead',
        problem: 'Dealers relied on an aging portal to structure and submit deals.',
        approach: 'Started the new portal\'s codebase and led its development as a replacement for the older ' +
            'version.',
        outcome: 'Replaced the older portal with a new application where dealers structure and submit deals ' +
            'themselves.'
    },
    {
        name: 'Titles Management Application',
        role: 'Led the team',
        problem: 'Title tracking relied heavily on spreadsheets, making status hard to follow at scale.',
        approach: 'Led the team that built a purpose-built application for tracking titles and records.',
        outcome: 'Gave the titles team a dedicated system for tracking title status, with less reliance on ' +
            'spreadsheets.'
    },
    {
        name: 'Partner Integration API',
        problem: 'A lending partner\'s data model didn\'t match Arivo\'s, blocking clean integration.',
        approach: 'Built the first version of a normalization API that translates between the two data models. ' +
            'Other engineers have since extended it.',
        outcome: 'Unblocked the partnership without forcing either side to restructure their core systems.'
    },
    {
        name: 'Shared Vue.js Component Library',
        role: 'Led the initiative',
        problem: 'Each app in the team\'s suite implemented its own UI components, causing visual drift and ' +
            'duplicated work.',
        approach: 'Proposed and named the shared Vue.js component library, helped define its approach and helped ' +
            'drive adoption, with another team building it.',
        outcome: 'Was used by 4 apps, standardizing UI patterns and cutting duplicate component work. It is no ' +
            'longer in use, and the project taught us a lot about maintaining shared resources.'
    }
]
</script>

<template>
    <div class="mx-auto max-w-3xl space-y-6">
        <h1 class="section-title">Case Studies</h1>
        <p class="-mt-4 text-center text-neutral-300">
            Work from my time at
            <ExternalLink href="https://arivo.com">Arivo Acceptance</ExternalLink>.
        </p>

        <article v-for="study in caseStudies" :key="study.name" class="card space-y-4">
            <header>
                <h2 class="text-xl font-semibold">{{ study.name }}</h2>
                <p v-if="study.role" class="text-sm text-neutral-400">{{ study.role }}</p>
            </header>
            <section>
                <h3 class="text-sm font-semibold uppercase tracking-wide text-amber-400">Problem</h3>
                <p class="max-w-[65ch] leading-relaxed text-neutral-300">{{ study.problem }}</p>
            </section>
            <section>
                <h3 class="text-sm font-semibold uppercase tracking-wide text-sky-400">Approach</h3>
                <p class="max-w-[65ch] leading-relaxed text-neutral-300">{{ study.approach }}</p>
            </section>
            <section>
                <h3 class="text-sm font-semibold uppercase tracking-wide text-emerald-400">Outcome</h3>
                <p class="max-w-[65ch] text-lg font-semibold leading-snug text-neutral-50">{{ study.outcome }}</p>
            </section>
        </article>
    </div>
</template>
