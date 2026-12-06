'use client'

import * as React from 'react'
import { BrainSolidIcon } from '@/components/icons/BrainSolidIcon'
import { AreaChart } from '@/components/ui/charts'
import { Delta } from '@/components/ui/delta'
import { Stat, StatGroup } from '@/components/ui/stat'
import { Sweep } from '@/components/ui/sweep'
import { cn } from '@/lib/utils'
import { ChartBarIcon, GlobeAltIcon, HomeIcon, RocketLaunchIcon, SparklesIcon } from '@heroicons/react/24/solid'

/*
 * The right panel of the sign-in and sign-up card: what Orchly is for, then the product itself on
 * the brand sweep. The window is built from the app's real parts (the black rail, Stat tiles, the
 * area chart) rather than a screenshot, so it is sharp at any size and follows the design system
 * when it changes. It is drawn at full size and scaled to 60%, and runs off the panel's right and
 * bottom edges, so only its top-left corner is framed.
 *
 * All data is invented for the illustration; no customer data is shown.
 */

// Data

const NAV = [
  { label: 'Home', icon: HomeIcon },
  { label: 'AI Search', icon: SparklesIcon, active: true },
  { label: 'Organic', icon: ChartBarIcon },
  { label: 'Agents', icon: RocketLaunchIcon },
  { label: 'Brand', icon: BrainSolidIcon },
  { label: 'Site', icon: GlobeAltIcon },
]

/* Share of AI answers that mention the brand, against its closest competitor, over two weeks. */
const TREND = ['Mar 3', 'Mar 4', 'Mar 5', 'Mar 6', 'Mar 7', 'Mar 8', 'Mar 9', 'Mar 10', 'Mar 11', 'Mar 12', 'Mar 13', 'Mar 14'].map(
  (day, i) => ({ day, you: 38 + i * 2 + (i % 3), competitor: 44 - (i % 4) - Math.floor(i / 3) }),
)

const PLATFORMS = [
  { name: 'ChatGPT', logo: '/provider-logos/openai.png', share: 64, delta: 12 },
  { name: 'Gemini', logo: '/provider-logos/gemini.png', share: 58, delta: 9 },
  { name: 'Perplexity', logo: '/provider-logos/perplexity.png', share: 51, delta: 15 },
  { name: 'Google AI Overviews', logo: '/provider-logos/google.png', share: 47, delta: 6 },
]

// Panel

export function AuthShowcase() {
  return (
    <Sweep className="flex h-full flex-col">
      <div className="relative flex flex-col gap-2 px-9 pt-10">
        <p className="heading-surface">
          Grow your visibility in <span className="text-gradient-brand">AI search</span> and Google
        </p>
        <p className="text-sm text-foreground-secondary">
          See how ChatGPT, Gemini and Google talk about your brand, and let agents act on it.
        </p>
      </div>

      <div className="relative mt-8 min-h-0 flex-1 overflow-hidden" aria-hidden inert>
        <ProductWindow className="absolute top-0 left-16 h-250 w-250 origin-top-left scale-60 rounded-tl-2xl shadow-dialog" />
      </div>
    </Sweep>
  )
}

// The window

/* The app as a signed-in user sees it: the black rail and the white content card beside it. The
   caller sizes and places it (the showcase panel, or full screen behind the sign-in card). */
export function ProductWindow({ className }: { className?: string }) {
  return (
    <div className={cn('flex overflow-hidden bg-inverse', className)}>
      <Rail />
      <main className="my-2 flex min-w-0 flex-1 flex-col gap-6 rounded-l-2xl bg-background px-8 py-6">
        <Overview />
      </main>
    </div>
  )
}

/* The app's collapsed rail: black, each icon over its label. */
function Rail() {
  return (
    <aside className="surface-inverse flex w-22 shrink-0 flex-col items-center gap-1 bg-sidebar px-2 pb-3">
      <div className="flex h-16 shrink-0 items-center justify-center">
        <img src="/Orchly-icon.svg" alt="" className="size-8 rounded-lg" />
      </div>
      {NAV.map(({ label, icon: Icon, active }) => (
        <span
          key={label}
          className={cn(
            'flex w-full flex-col items-center gap-1 rounded-field px-1 py-2 text-sidebar-foreground',
            active && 'bg-sidebar-accent text-sidebar-accent-foreground',
          )}
        >
          <Icon className="size-5" />
          <span className="text-2xs">{label}</span>
        </span>
      ))}
    </aside>
  )
}

function Overview() {
  return (
    <>
      <h2 className="heading-page">AI Visibility</h2>

      <div className="overflow-hidden rounded-xl border border-border">
        <StatGroup columns={3} divided>
          <Stat label="Visibility score" value="60.6%" delta={<Delta value={48.1} suffix="%" />} />
          <Stat label="Avg. sentiment" value="75.9" delta={<Delta value={8.4} suffix="%" />} />
          <Stat label="Avg. position" value="#2.1" delta={<Delta value={-9} suffix="%" lowerIsBetter />} />
        </StatGroup>
        <div className="p-4">
          <AreaChart
            data={TREND}
            xKey="day"
            series={[
              { key: 'you', label: 'Your brand', format: 'integer' },
              { key: 'competitor', label: 'Top competitor', format: 'integer', dashed: true },
            ]}
            height="xs"
            hideTooltip
            legend
            label="Share of AI answers mentioning your brand"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border">
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_5rem] bg-subtle px-4 py-2 text-xm text-foreground-secondary">
          <span>Platform</span>
          <span>Mentioned in answers</span>
          <span className="text-right">Change</span>
        </div>
        {PLATFORMS.map((p) => (
          <div key={p.name} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_5rem] items-center border-t border-border px-4 py-3 text-sm text-foreground">
            <span className="flex items-center gap-2">
              <img src={p.logo} alt="" className="size-4 shrink-0 rounded-sm object-contain" />
              {p.name}
            </span>
            <span className="flex items-center gap-3">
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-track">
                <span className="block h-full rounded-full bg-gradient-brand" style={{ width: `${p.share}%` }} />
              </span>
              <span className="w-10 tabular-nums">{p.share}%</span>
            </span>
            <span className="text-right">
              <Delta value={p.delta} suffix="%" />
            </span>
          </div>
        ))}
      </div>
    </>
  )
}
