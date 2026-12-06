'use client';

import { EmptyState } from '@/components/ui/empty-state';

/**
 * The whole page while the first run is going, instead of a banner over skeleton widgets.
 *
 * The claims are true, not padding: prompts are created due immediately, the orchestrator picks
 * them up on a 15-minute cron and the poller collects results on a 10-minute one, so 20 to 30
 * minutes is the real window. Nothing promises an email, because nothing sends one.
 */

/** The engines we actually query, orbiting the mark so the wait has a recognisable shape. */
const ENGINES = [
  '/provider-logos/openai.png',
  '/provider-logos/anthropic.png',
  '/provider-logos/perplexity.png',
  '/provider-logos/gemini.png',
  '/provider-logos/copilot.png',
];

export function FirstRunState({ failed = false }: { failed?: boolean }) {
  if (failed) {
    return (
      <EmptyState
        variant="feature"
        logos={ENGINES}
        title="The first run did not finish"
        description="We could not reach the AI models. The next scheduled run retries on its own, and nothing you set up is lost."
        docs={['aiVisibility', 'aiPrompts']}
      />
    );
  }

  return (
    <EmptyState
      variant="waiting"
      logos={ENGINES}
      docs={['aiVisibility', 'aiPrompts']}
      title="Collecting your first results"
      description={
        <>
          We&apos;re running your questions across ChatGPT, Claude, Perplexity and Google AI. This takes{' '}
          <span className="font-medium text-foreground">20 to 30 minutes</span>.
        </>
      }
    />
  );
}
