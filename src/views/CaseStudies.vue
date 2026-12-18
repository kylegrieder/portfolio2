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
        problem: 'Risk decisions were manual and slow, creating a bottleneck between application and approval.',
        approach: 'Built a config-driven risk calculation engine so underwriting rules could be tuned without ' +
            'code changes.',
        outcome: 'Cut decision time from roughly an hour to about 11 minutes.'
    },
    {
        name: 'Original Loan Origination System',
        role: 'Built as a team lead',
        problem: 'Arivo had no system to originate loans. The process depended on manual workflows with no ' +
            'centralized platform or bureau connectivity.',
        approach: 'Designed and built the origination system from the ground up, including direct TransUnion ' +
            'and Experian bureau integrations and dealer-management tooling for partner dealerships.',
        outcome: 'Delivered the foundational platform that Arivo\'s lending operations still run on today.'
    },
    {
        name: 'Dealer Loan Structuring Portal',
        role: 'Built as a team lead',
        problem: 'Dealers had no self-serve way to structure loan terms, adding friction and manual ' +
            'back-and-forth to every deal.',
        approach: 'Architected and led development of a dedicated portal for dealers to structure loans ' +
            'directly.',
        outcome: 'Increased loan volume and processing efficiency for the dealer channel.'
    },
    {
        name: 'Titles Management Application',
        problem: 'Title tracking lived in spreadsheets, making status hard to track and error-prone at scale.',
        approach: 'Replaced the spreadsheet process with a purpose-built titles management application.',
        outcome: 'Processed titles about 20% faster with a clear audit trail.'
    },
    {
        name: 'Partner Integration API',
        problem: 'A lending partner\'s data model didn\'t match Arivo\'s, blocking clean integration.',
        approach: 'Built a normalization API layer to translate between the two data models.',
        outcome: 'Unblocked the partnership without forcing either side to restructure their core systems.'
    },
    {
        name: 'Shared Vue.js Component Library',
        role: 'Led the initiative',
        problem: 'Each app in the team\'s suite implemented its own UI components, causing visual drift and ' +
            'duplicated work.',
        approach: 'Led the initiative to create a shared Vue.js component library, with another team ' +
            'building it.',
        outcome: 'Now used by 4 apps, standardizing UI patterns and cutting duplicate component work.'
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
