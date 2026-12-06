import * as React from 'react'

import { cn } from '@/lib/utils'

/*
 * The brand sweep background: an airbrushed pink and blue corner behind the content, from the
 * marketing site (styles/brand.css). For rare brand moments such as an empty state, an upgrade
 * card or a welcome panel; never behind dense UI.
 *
 *   <Sweep className="rounded-2xl p-8">…</Sweep>
 *   <Sweep tone="dark" strength={0.6}>…</Sweep>
 *
 * `strength` scales the streaks (0 hides them, 0.6 is the softer card version) and `echo` the
 * faint bottom-left mirror. Everything else is tuned in brand.css.
 */
export function Sweep({
  tone = 'light',
  strength,
  echo,
  className,
  style,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  tone?: 'light' | 'dark'
  strength?: number
  echo?: number
}) {
  return (
    <div
      className={cn('sweep', tone === 'dark' && 'sweep-dark', className)}
      style={{
        ...(strength != null && { '--sweep-str': strength }),
        ...(echo != null && { '--sweep-echo': echo }),
        ...style,
      } as React.CSSProperties}
      {...props}
    />
  )
}
