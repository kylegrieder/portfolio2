<script setup lang="ts">
interface CaseStudy {
    name: string
    role?: string
    problem: string
    approach: string
    outcome: string
}

const caseStudies: CaseStudy[] = [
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
        name: 'Loan Risk Calculation Engine',
        role: 'Built as a team lead',
        problem: 'Risk decisions were manual and slow, creating a bottleneck between application and approval.',
        approach: 'Built a config-driven risk calculation engine so underwriting rules could be tuned without ' +
            'code changes.',
        outcome: 'Cut decision time from roughly an hour to about 11 minutes.'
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
        problem: 'Each app in the team\'s suite implemented its own UI components, causing visual drift and ' +
            'duplicated work.',
        approach: 'Led the initiative to create a shared Vue.js component library, with another team ' +
            'building it.',
        outcome: 'Now used by 4 apps, standardizing UI patterns and cutting duplicate component work.'
    }
]
</script>

<template>
    <div class="max-w-3xl mx-auto space-y-6">
        <h1 class="section-title">Case Studies</h1>
        <p class="text-center text-neutral-400 -mt-4">
            Work from my time at
            <a href="https://arivo.com" target="_blank" class="underline hover:text-neutral-200">Arivo Acceptance</a>.
        </p>

        <div v-for="study in caseStudies" :key="study.name" class="card space-y-3">
            <div>
                <div class="text-xl font-semibold">{{ study.name }}</div>
                <div v-if="study.role" class="text-sm text-neutral-400">{{ study.role }}</div>
            </div>
            <div>
                <div class="text-sm font-semibold text-neutral-400 uppercase tracking-wide">Problem</div>
                <p class="text-neutral-200 leading-relaxed">{{ study.problem }}</p>
            </div>
            <div>
                <div class="text-sm font-semibold text-neutral-400 uppercase tracking-wide">Approach</div>
                <p class="text-neutral-200 leading-relaxed">{{ study.approach }}</p>
            </div>
            <div>
                <div class="text-sm font-semibold text-neutral-400 uppercase tracking-wide">Outcome</div>
                <p class="text-neutral-200 leading-relaxed">{{ study.outcome }}</p>
            </div>
        </div>
    </div>
</template>
