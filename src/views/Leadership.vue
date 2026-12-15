<script setup lang="ts">
import MetricCompare from '../components/MetricCompare.vue'

interface Metric {
    label: string
    headline: string
    before: number
    now: number
    beforeText: string
    nowText: string
    max?: number
    note?: string
}

const teamWindows = { before: 'Aug 2024 to Jan 2025', now: 'Jun 14 to Dec 14, 2026' }
const pilotWindows = { before: 'Mar to Aug 2026', now: 'Sep 1 to Dec 14, 2026' }

const teamMetrics: Metric[] = [
    {
        label: 'Delivered per engineer-month',
        headline: '+69%',
        before: 6.8,
        now: 11.5,
        beforeText: '6.8',
        nowText: '11.5',
        note: 'Ticket size is not controlled for.'
    },
    {
        label: 'Escaped bugs per 100 tickets delivered',
        headline: '−69%',
        before: 37.6,
        now: 11.8,
        beforeText: '37.6',
        nowText: '11.8',
        note: '79 to 58 production-escaped bugs while delivery more than doubled.'
    },
    {
        label: 'Unplanned share of delivered work',
        headline: '−15 pts',
        before: 32.4,
        now: 17.2,
        beforeText: '32.4%',
        nowText: '17.2%',
        max: 100,
        note: 'Bugs, production requests and DBA requests.'
    },
    {
        label: 'Tickets delivered',
        headline: '+135%',
        before: 210,
        now: 493,
        beforeText: '210',
        nowText: '493'
    },
    {
        label: 'Tech-debt items completed',
        headline: '28 items',
        before: 1,
        now: 28,
        beforeText: 'Not tracked',
        nowText: '28',
        note: 'Tech-debt tracking introduced; essentially none was tracked before.'
    },
    {
        label: 'Engineers on the team',
        headline: '5 to 7',
        before: 5,
        now: 7,
        beforeText: '5',
        nowText: '7',
        note: '5 permanent plus 2 contractors, counted from Jira activity.'
    }
]

const pilotMetrics: Metric[] = [
    {
        label: 'Tickets engineers wrote themselves',
        headline: '47% to 82%',
        before: 47,
        now: 82,
        beforeText: '47%',
        nowText: '82%',
        max: 100
    },
    {
        label: 'Written peer review on merge requests',
        headline: '16% to 40%',
        before: 16,
        now: 40,
        beforeText: '16%',
        nowText: '40%',
        max: 100,
        note: 'Measured through Oct 2026.'
    },
    {
        label: 'Feature health updates written by engineers',
        headline: '0% to 87%',
        before: 0,
        now: (34 / 39) * 100,
        beforeText: '0 of 88',
        nowText: '34 of 39',
        max: 100,
        note: 'Productboard updates, measured through Oct 2026.'
    },
    {
        label: 'Delivered per engineer-month',
        headline: 'Flat',
        before: 13.9,
        now: 13.5,
        beforeText: '13.9',
        nowText: '13.5',
        note: 'No loss of throughput.'
    }
]

const allFigures = [
    { metric: 'Tickets delivered', before: '210', now: '493', change: '+135%' },
    { metric: 'Delivered per engineer-month', before: '6.8', now: '11.5', change: '+69%' },
    { metric: 'Escaped bugs per 100 delivered', before: '37.6', now: '11.8', change: '−69%' },
    { metric: 'Bugs reported from outside the team, per month', before: '17.0', now: '12.7', change: '−25%' },
    { metric: 'Unplanned share of delivered work', before: '32.4%', now: '17.2%', change: '−15 pts' },
    { metric: 'Planned feature share', before: '67.1%', now: '69.4%', change: '+2.3 pts' },
    { metric: 'Tech-debt items completed', before: 'Not tracked', now: '28', change: 'n/a' },
    { metric: 'Engineers (from Jira activity)', before: '5', now: '7', change: '+40%' },
    { metric: 'Median cycle time, in days', before: '7.9', now: '6.8', change: '−15% (95% range −33% to −1%)' }
]
</script>

<template>
    <div class="max-w-3xl mx-auto space-y-8">
        <h1 class="section-title">Leadership &amp; Impact</h1>

        <div class="card space-y-2">
            <div class="text-xl font-semibold">Current scope</div>
            <p class="text-neutral-200 leading-relaxed">
                Founded and lead COFI, the team behind
                <a href="https://arivo.com" target="_blank" class="underline hover:text-neutral-50">Arivo Acceptance</a>'s
                auto-loan originations and funding systems. I grew it to 7 engineers (5 permanent, 2 contractors)
                who own 15 services, 13 in Go and 2 Vue/Nuxt apps, and I own architecture and delivery for the
                applications supporting a loan portfolio of <span class="font-semibold">$650M+</span>
                and fluctuating (<span class="text-neutral-400">$655M as of Dec 14, 2026</span>).
            </p>
            <p class="text-neutral-200 leading-relaxed">
                Recipient of Arivo Acceptance's Journey of Excellence award for contributions to the company's
                technology platform.
            </p>
        </div>

        <div class="space-y-4">
            <div class="text-xl font-semibold text-center">Team results</div>
            <p class="text-neutral-400 text-center -mt-2">
                COFI team · Jira project CO · delivered work across two six-month windows.
            </p>
            <p class="text-neutral-300 text-center text-sm">
                I led the team through this period. It began alongside a product manager transition, so I treat
                it as a team result, not a solo one.
            </p>
            <div class="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-neutral-400">
                <span class="flex items-center gap-2">
                    <span class="inline-block w-3 h-3 rounded-sm bg-neutral-500"></span>Before: {{ teamWindows.before }}
                </span>
                <span class="flex items-center gap-2">
                    <span class="inline-block w-3 h-3 rounded-sm bg-blue-500"></span>Now: {{ teamWindows.now }}
                </span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MetricCompare v-for="metric in teamMetrics" :key="metric.label" v-bind="metric" />
            </div>
        </div>

        <div class="space-y-4">
            <div class="text-xl font-semibold text-center">Product engineering pilot</div>
            <p class="text-neutral-300 text-center">
                Since September 2026 I have led a six-month pilot in which COFI runs without a day-to-day PM and
                engineers own specs, stakeholder sign-off and QA. These results cover the four engineers in the
                pilot.
            </p>
            <div class="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-neutral-400">
                <span class="flex items-center gap-2">
                    <span class="inline-block w-3 h-3 rounded-sm bg-neutral-500"></span>Before: {{ pilotWindows.before }}
                </span>
                <span class="flex items-center gap-2">
                    <span class="inline-block w-3 h-3 rounded-sm bg-blue-500"></span>Now: {{ pilotWindows.now }}
                </span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MetricCompare v-for="metric in pilotMetrics" :key="metric.label" v-bind="metric" />
            </div>
        </div>

        <details class="card text-sm text-neutral-300">
            <summary class="cursor-pointer text-base font-semibold text-neutral-100">
                All measured figures and method
            </summary>
            <div class="mt-4 space-y-4">
                <div class="overflow-x-auto">
                    <table class="w-full text-left">
                        <thead>
                            <tr class="text-neutral-400 border-b border-neutral-700">
                                <th class="py-2 pr-3 font-normal">Metric</th>
                                <th class="py-2 pr-3 font-normal">Before</th>
                                <th class="py-2 pr-3 font-normal">Now</th>
                                <th class="py-2 font-normal">Change</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="row in allFigures" :key="row.metric" class="border-b border-neutral-800 align-top">
                                <td class="py-2 pr-3">{{ row.metric }}</td>
                                <td class="py-2 pr-3 whitespace-nowrap">{{ row.before }}</td>
                                <td class="py-2 pr-3 whitespace-nowrap">{{ row.now }}</td>
                                <td class="py-2">{{ row.change }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p class="text-neutral-400">
                    Source: Jira project CO, pulled through the Jira REST API with full status history. The pull
                    matched Jira's own counts.
                </p>
                <p class="text-neutral-400">
                    Delivered means resolved as Done, excluding epics and sub-tasks, and only tickets that entered
                    a real work status at least once, which leaves out bulk backlog cleanups. Planned work is Task,
                    Story and Spike; unplanned work is Bug, Production Request and DBA Request. An escaped bug is a
                    bug copied from a production report.
                </p>
                <p class="text-neutral-400">
                    Windows: Aug 1, 2024 to Jan 31, 2025 versus Jun 14 to Dec 14, 2026. For the pilot: Mar 1 to
                    Aug 31, 2026 versus Sep 1 to Dec 14, 2026, for the four engineers involved. Engineer counts
                    come from Jira activity.
                </p>
            </div>
        </details>
    </div>
</template>
