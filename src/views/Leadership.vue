<script setup lang="ts">
import MetricCompare from '../components/MetricCompare.vue'
import ExternalLink from '../components/ExternalLink.vue'

interface Metric {
    label: string
    headline: string
    before: number | null
    now: number
    beforeText: string
    nowText: string
    max?: number
    note?: string
    cohort?: string
    period?: string
}

const teamWindows = { before: 'Aug 2024 to Jan 2025', now: 'Jun 14 to Dec 14, 2026' }
const pilotWindows = { before: 'Mar to Aug 2026', now: 'Sep 1 to Dec 14, 2026' }
const teamPeriod = `Before: ${teamWindows.before}. Now: ${teamWindows.now}.`
const pilotPeriod = `Before: ${pilotWindows.before}. Now: ${pilotWindows.now}.`
const pilotPeriodThroughOct = `Before: ${pilotWindows.before}. Now: Sep to Oct 2026.`

// The four results I would like to be judged on. Everything else lives in the table below.
const teamMetrics: Metric[] = [
    {
        label: 'Delivered per engineer-month',
        headline: '+69%',
        before: 6.8,
        now: 11.5,
        beforeText: '6.8',
        nowText: '11.5',
        cohort: 'COFI engineers, excluding my own tickets',
        period: teamPeriod,
        note: 'Ticket size is not controlled for.'
    },
    {
        label: 'Production-escaped bugs per 100 tickets delivered',
        headline: '−69%',
        before: 37.6,
        now: 11.8,
        beforeText: '37.6',
        nowText: '11.8',
        cohort: 'Whole COFI team',
        period: teamPeriod,
        note: '79 to 58 bugs that escaped to production, while delivery more than doubled. ' +
            'Based on how bugs were labeled in Jira.'
    },
    {
        label: 'Unplanned share of delivered work',
        headline: '−15 pts',
        before: 32.4,
        now: 17.2,
        beforeText: '32.4%',
        nowText: '17.2%',
        max: 100,
        cohort: 'Whole COFI team',
        period: teamPeriod,
        note: 'Bugs, production requests and database (DBA) requests.'
    },
    {
        label: 'Tickets delivered',
        headline: '+135%',
        before: 210,
        now: 493,
        beforeText: '210',
        nowText: '493',
        cohort: 'Whole COFI team',
        period: teamPeriod
    }
]

const pilotCohort = 'The 4 pilot engineers'
const pilotMetrics: Metric[] = [
    {
        label: 'Tickets engineers wrote themselves',
        headline: '47% to 82%',
        before: 47,
        now: 82,
        beforeText: '47%',
        nowText: '82%',
        max: 100,
        cohort: pilotCohort,
        period: pilotPeriod
    },
    {
        label: 'Written peer review on merge requests',
        headline: '16% to 40%',
        before: 16,
        now: 40,
        beforeText: '16%',
        nowText: '40%',
        max: 100,
        cohort: pilotCohort,
        period: pilotPeriodThroughOct
    },
    {
        label: 'Feature health updates written by engineers',
        headline: '0% to 87%',
        before: 0,
        now: (34 / 39) * 100,
        beforeText: '0 of 88',
        nowText: '34 of 39',
        max: 100,
        cohort: pilotCohort,
        period: pilotPeriodThroughOct
    }
]

const allFigures = [
    { metric: 'Tickets delivered', before: '210', now: '493', change: '+135%' },
    { metric: 'Delivered per engineer-month', before: '6.8', now: '11.5', change: '+69%' },
    { metric: 'Production-escaped bugs per 100 delivered', before: '37.6', now: '11.8', change: '−69%' },
    { metric: 'Bugs reported from outside the team, per month', before: '17.0', now: '12.7', change: '−25%' },
    { metric: 'Unplanned share of delivered work', before: '32.4%', now: '17.2%', change: '−15 pts' },
    { metric: 'Planned feature share', before: '67.1%', now: '69.4%', change: '+2.3 pts' },
    { metric: 'Tech-debt items completed', before: 'Not tracked', now: '28', change: 'n/a' },
    { metric: 'Engineers (from Jira activity)', before: '5', now: '7', change: '+40%' },
    { metric: 'Median cycle time, in days', before: '7.9', now: '6.8', change: '−15% (95% range −33% to −1%)' },
    { metric: 'Pilot: tickets engineers wrote themselves', before: '47%', now: '82%', change: '+35 pts' },
    { metric: 'Pilot: written peer review on merge requests (through Oct 2026)', before: '16%', now: '40%', change: '+24 pts' },
    { metric: 'Pilot: feature health updates written by engineers (through Oct 2026)', before: '0 of 88', now: '34 of 39', change: '0% to 87%' },
    { metric: 'Pilot: delivered per engineer-month', before: '13.9', now: '13.5', change: 'Flat' }
]
</script>

<template>
    <div class="mx-auto max-w-3xl space-y-10">
        <h1 class="section-title !mb-0">Leadership &amp; Impact</h1>

        <section class="card space-y-3">
            <h2 class="text-xl font-semibold">Current scope</h2>
            <p class="max-w-[65ch] leading-relaxed text-neutral-200">
                Founded and lead COFI, the team behind
                <ExternalLink href="https://arivo.com">Arivo Acceptance</ExternalLink>'s
                auto-loan originations and funding systems. I grew the team to 7 engineers at its peak (5
                permanent, 2 contractors) and now lead 4, after the team moved to a product engineering model.
                The team owns 15 services, and I'm responsible for architecture and delivery across them. Those
                systems support originations and funding for a lender with a multimillion-dollar loan portfolio.
            </p>
            <p class="max-w-[65ch] leading-relaxed text-neutral-200">
                Recipient of Arivo Acceptance's Journey of Excellence award for contributions to the company's
                technology platform.
            </p>
        </section>

        <section class="space-y-4">
            <h2 class="text-xl font-semibold">Team results</h2>
            <p class="max-w-[65ch] leading-relaxed text-neutral-700 dark:text-neutral-300">
                COFI team, Jira project CO, delivered work across two six-month windows. I led the team through
                this period. It began alongside a product manager transition, so I treat it as a team result, not
                a solo one.
            </p>
            <div class="flex flex-wrap gap-x-6 gap-y-1 text-sm text-neutral-700 dark:text-neutral-300">
                <span class="flex items-center gap-2">
                    <span class="inline-block h-3 w-3 rounded-sm bg-neutral-500"></span>Before: {{ teamWindows.before }}
                </span>
                <span class="flex items-center gap-2">
                    <span class="inline-block h-3 w-3 rounded-sm bg-blue-500"></span>Now: {{ teamWindows.now }}
                </span>
            </div>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <MetricCompare v-for="metric in teamMetrics" :key="metric.label" v-bind="metric" />
            </div>
            <p class="max-w-[65ch] leading-relaxed text-neutral-700 dark:text-neutral-300">
                I also introduced tech-debt tracking: 28 tech-debt items were completed in the last six months,
                against essentially none tracked before.
            </p>
        </section>

        <section class="space-y-4">
            <h2 class="text-xl font-semibold">Product engineering pilot</h2>
            <p class="max-w-[65ch] leading-relaxed text-neutral-700 dark:text-neutral-300">
                Since September 2026 I have led COFI through a six-month pilot of a product engineering model
                developed by Arivo's product organization. The team runs without a day-to-day PM, and engineers own
                specs and stakeholder sign-off. They took on QA in late November. These results cover the four
                engineers in the pilot.
            </p>
            <div class="flex flex-wrap gap-x-6 gap-y-1 text-sm text-neutral-700 dark:text-neutral-300">
                <span class="flex items-center gap-2">
                    <span class="inline-block h-3 w-3 rounded-sm bg-neutral-500"></span>Before: {{ pilotWindows.before }}
                </span>
                <span class="flex items-center gap-2">
                    <span class="inline-block h-3 w-3 rounded-sm bg-blue-500"></span>Now: see each card
                </span>
            </div>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <MetricCompare v-for="metric in pilotMetrics" :key="metric.label" v-bind="metric" />
            </div>
            <p class="max-w-[65ch] leading-relaxed text-neutral-700 dark:text-neutral-300">
                Throughput was roughly flat: 13.9 items delivered per engineer-month before the pilot and 13.5
                during it.
            </p>
        </section>

        <details class="card text-sm text-neutral-300">
            <summary class="cursor-pointer py-2.5 text-base font-semibold text-neutral-100">
                All measured figures and method
            </summary>
            <div class="mt-4 space-y-4">
                <div class="overflow-x-auto">
                    <table class="w-full text-left">
                        <caption class="sr-only">Every measured figure, before and now</caption>
                        <thead>
                            <tr class="border-b border-neutral-700 text-neutral-300">
                                <th scope="col" class="py-2 pr-3 font-normal">Metric</th>
                                <th scope="col" class="py-2 pr-3 font-normal">Before</th>
                                <th scope="col" class="py-2 pr-3 font-normal">Now</th>
                                <th scope="col" class="py-2 font-normal">Change</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="row in allFigures" :key="row.metric" class="border-b border-neutral-800 align-top">
                                <th scope="row" class="py-2 pr-3 font-normal">{{ row.metric }}</th>
                                <td class="whitespace-nowrap py-2 pr-3">{{ row.before }}</td>
                                <td class="whitespace-nowrap py-2 pr-3">{{ row.now }}</td>
                                <td class="py-2">{{ row.change }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p class="max-w-[65ch] text-neutral-300">
                    Source: Jira project CO, pulled through the Jira REST API with full status history. The pull
                    matched Jira's own counts.
                </p>
                <p class="max-w-[65ch] text-neutral-300">
                    Delivered means resolved as Done, excluding epics and sub-tasks, and only tickets that entered
                    a real work status at least once, which leaves out bulk backlog cleanups. Planned work is Task,
                    Story and Spike; unplanned work is Bug, Production Request and DBA Request. An escaped bug is a
                    bug copied from a production report.
                </p>
                <p class="max-w-[65ch] text-neutral-300">
                    Windows: Aug 1, 2024 to Jan 31, 2025 versus Jun 14 to Dec 14, 2026. For the pilot: Mar 1 to
                    Aug 31, 2026 versus Sep 1 to Dec 14, 2026, for the four engineers involved. Peer review and
                    feature health updates were measured Sep to Oct 2026 only. Engineer counts come from Jira
                    activity.
                </p>
            </div>
        </details>

        <p class="text-sm text-neutral-400">Figures last updated December 2026.</p>
    </div>
</template>
