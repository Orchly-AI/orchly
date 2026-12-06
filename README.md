<p align="center">
  <a href="https://orchly.ai"><img src=".github/assets/logo.png" height="48" alt="Orchly AI"></a>
</p>

<h3 align="center">Open-source AI search visibility</h3>

<p align="center">
  See how ChatGPT, Perplexity, Gemini, Claude, Google AI Mode and AI Overviews talk about your
  brand, which sources they cite, and how much traffic AI sends you.
</p>

<p align="center">
  <a href="https://orchly.ai"><strong>Website</strong></a> ·
  <a href="docs/README.md"><strong>Docs</strong></a> ·
  <a href="#self-hosting"><strong>Self-host</strong></a> ·
  <a href="https://orchly.ai"><strong>Orchly Cloud</strong></a> ·
  <a href="https://github.com/orchly-ai/orchly/issues"><strong>Issues</strong></a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0-a3126f" alt="License: AGPL-3.0"></a>
  <a href="https://github.com/orchly-ai/orchly/actions/workflows/tests.yml"><img src="https://github.com/orchly-ai/orchly/actions/workflows/tests.yml/badge.svg" alt="Tests"></a>
  <a href="https://github.com/orchly-ai/orchly/pkgs/container/orchly"><img src="https://img.shields.io/badge/docker-ghcr.io%2Forchly--ai%2Forchly-2496ed?logo=docker&logoColor=white" alt="Docker image"></a>
  <a href="https://github.com/orchly-ai/orchly/stargazers"><img src="https://img.shields.io/github/stars/orchly-ai/orchly?style=flat&color=f98fd3" alt="GitHub stars"></a>
</p>

<p align="center">
  <img src=".github/assets/01-dashboard.webp" alt="The Orchly dashboard: visibility score, share of voice, sentiment and average position over 30 days, next to a competitor leaderboard" width="100%">
</p>

## Why Orchly

People now ask AI assistants which product to buy, and the answer names a few brands and cites a
few pages. Search Console doesn't show any of that. Orchly runs the prompts your customers ask,
across every major AI engine, and records each answer: who was mentioned, in what position, with
what sentiment, citing which sources. Then it shows you where you're missing and why.

It also covers the classic side: Google Search Console, GA4 and Bing joined into one page-level
view, and the AI crawlers and AI referrals that reach your site.

## What you get

<table>
  <tr>
    <td width="50%" valign="top">
      <img src=".github/assets/02-citations.webp" alt="Citations: the pages and domains AI answers cite for your topics">
      <h4>Citation gaps</h4>
      The pages and domains AI cites for your topics, which of them name you, and which name only
      your competitors.
    </td>
    <td width="50%" valign="top">
      <img src=".github/assets/07-competitors.webp" alt="Competitors: a matrix of visibility for each brand on each prompt">
      <h4>Competitor benchmarking</h4>
      Visibility for every brand on every prompt, platform and topic, so you see exactly where a
      competitor wins.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src=".github/assets/05-perception.webp" alt="Perception: sentiment, what AI says most about you, and a fact check against your own facts">
      <h4>Perception and fact check</h4>
      What AI says about you, the objections it raises, and its claims checked against the facts in
      your Brand Brain.
    </td>
    <td width="50%" valign="top">
      <img src=".github/assets/08-responses.webp" alt="A single AI answer with detected brands, sentiment and the sources it cited">
      <h4>Every answer, with sources</h4>
      Read each answer that mentions you: brands detected, your position, sentiment, and the
      citations behind it.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src=".github/assets/06-ai-traffic.webp" alt="AI traffic: crawler and human visits from ChatGPT, Perplexity, Claude and Gemini">
      <h4>AI traffic analytics</h4>
      AI crawler visits and the people AI assistants send you, by platform, page and country. From
      a Cloudflare Worker, Vercel middleware or the WordPress plugin; GA4 for site builders.
    </td>
    <td width="50%" valign="top">
      <h4>And the rest</h4>
      <ul>
        <li><b>Shopping</b>: your products in AI shopping answers.</li>
        <li><b>Prompt discovery</b>: prompts built from real questions in Search Console, Bing, Reddit and People Also Ask.</li>
        <li><b>Query fan-outs</b>: the searches an AI runs behind one answer.</li>
        <li><b>Organic search and Page 360</b>: Search Console, GA4 and Bing per page.</li>
        <li><b>Brand Brain</b>: the facts and voice everything is checked against.</li>
        <li><b>Shared reports</b>: a link your client or boss can open.</li>
        <li><b>REST API and MCP server</b>: the same data in your own tools and AI assistants.</li>
      </ul>
    </td>
  </tr>
</table>

### On Orchly Cloud

[Orchly Cloud](https://orchly.ai) runs this same code with paid features added on top. These are not
in this repository:

<table>
  <tr>
    <td width="50%" valign="top">
      <img src=".github/assets/03-opportunities.webp" alt="Opportunities found by agents, on a board: cited sources, missing pages and wrong claims">
      <h4>Opportunities</h4>
      Agents turn your answers, citations and search data into a ranked list of fixes.
    </td>
    <td width="50%" valign="top">
      <img src=".github/assets/04-agents.webp" alt="Agents that write content, correct wrong claims and pitch publishers">
      <h4>Agents</h4>
      Agents write and refresh pages, correct what AI gets wrong, and pitch the sites AI cites.
    </td>
  </tr>
</table>

## Self-hosting

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Forchly-ai%2Forchly&project-name=orchly&repository-name=orchly&env=TINYBIRD_HOST%2CTINYBIRD_READ_TOKEN%2CTINYBIRD_INGEST_TOKEN%2CUPSTASH_REDIS_REST_URL%2CUPSTASH_REDIS_REST_TOKEN%2CINNGEST_EVENT_KEY%2CINNGEST_SIGNING_KEY%2CVISITOR_HASH_SECRET%2CORCHLY_MIGRATE_ON_DEPLOY&envDefaults=%7B%22ORCHLY_MIGRATE_ON_DEPLOY%22%3A%221%22%7D&envDescription=Tinybird%2C%20Upstash%20Redis%20and%20Inngest%20keys%2C%20a%20random%20VISITOR_HASH_SECRET%20%28openssl%20rand%20-hex%2032%29%2C%20and%20ORCHLY_MIGRATE_ON_DEPLOY%3D1%20so%20each%20deploy%20applies%20the%20database%20migrations.&envLink=https%3A%2F%2Fgithub.com%2Forchly-ai%2Forchly%2Fblob%2Fmain%2Fdocs%2Fplatform%2Fdeploy-buttons.md%23vercel&stores=%5B%7B%22type%22%3A%22integration%22%2C%22integrationSlug%22%3A%22supabase%22%2C%22productSlug%22%3A%22supabase%22%7D%5D)
[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/orchly-ai/orchly)

Three ways to run your own Orchly, all on the same code and the same Supabase schema
(`docs/platform/self-hosting.md` compares them):

- **Docker**: `npx create-orchly` sets up Orchly with ClickHouse, Redis and Inngest in one compose
  stack, next to your Supabase project. By hand: `docs/platform/self-hosting-docker.md`.
- **Vercel** or **Cloudflare Workers**: the buttons above. What to create first and the steps after
  the first deploy: `docs/platform/deploy-buttons.md`.

Then add a Bright Data key so prompts collect answers (`docs/platform/brightdata-setup.md`) and,
for Google sign-in, Search Console and GA4, a Google OAuth client (`docs/platform/google-setup.md`).

**Install ping.** A self-hosted install reports a random install id, its version, edition, deploy
path, domain and counts of workspaces, users and tracked prompts once a day. Never customer data.
Set `ORCHLY_TELEMETRY_DISABLED=1` to turn it off. Details in `docs/platform/telemetry.md`.

## Editions

| | Community (this repository) | Orchly Cloud |
|---|---|---|
| AI Visibility, citations, competitors, perception, fan-outs | ✓ | ✓ |
| Shopping, prompt discovery, Brand Brain | ✓ | ✓ |
| Organic search, Page 360, AI traffic | ✓ | ✓ |
| Shared reports, REST API, MCP server, WordPress plugin | ✓ | ✓ |
| Opportunities, agents, content, Site Health | | ✓ |
| Hosting, updates and AI answer collection included | You run it | ✓ |
| License | AGPL-3.0 | Subscription |

Cloud's paid features are developed in Orchly's own repository. This one is generated from it and
passes the same checks. A few libraries in `src/lib/` exist for the paid features (`site-health/`, for example); in this
edition no page or job uses them.

## Repo map

```
src/app/                 Pages (app/[workspaceSlug]/...) and API routes (app/api/...)
src/components/          UI, grouped by feature; shared primitives in components/ui
src/lib/                 Domain logic, one folder per domain:
  ai-visibility/ perception/ shopping/ brand-identity/   AI search tracking and analysis
  gsc/ ga4/ bing/ organic/ pages/ keywords/             organic search and Page 360
  ai-traffic/ brain/                                    AI traffic, Brand Brain
  api/ ops/ agent-platform/                             public API, MCP server and the tools they run
  edition/                                              the registries paid features plug into
  tinybird/ analytics/ supabase/ cache/ security/ crypto/   infrastructure clients and guards
src/inngest/             Inngest functions (syncs, schedulers, fan-outs)
supabase/migrations/     The database schema; builds from empty and upgrades any earlier install
tinybird/                Tinybird project: datasources, materializations, endpoints (README inside)
docker/                  The Docker stack (compose file and its .env template)
packages/create-orchly/  `npx create-orchly`, the Docker installer
wordpress-plugin/        The Orchly WordPress plugin (4.x); wordpress-plugin-dev/ has its Docker E2E
scripts/                 Codegen, checks, the perf harness and database helpers
docs/                    Feature and platform docs, indexed in docs/README.md
```

**One job system.** Inngest runs every scheduled, fan-out and durable job (syncs, tracking runs,
reports), the same way on every deploy target. See
`docs/platform/background-jobs.md`.


## Local setup

Requires Node 24 (as in CI) and npm.

```bash
npm ci
cp .env.example .env.local      # fill in what you need; see below
npm run dev                     # http://localhost:3000
```

- **Database.** Point `NEXT_PUBLIC_SUPABASE_URL` and the keys at a Supabase project. For a local
  stack: `supabase start` then `supabase db reset` replays the baseline and later migrations.
- **Background jobs.** Set `INNGEST_DEV=1` and run the Inngest dev server:
  `npx inngest-cli@latest dev -u http://localhost:3000/api/inngest`.
- Without Tinybird, Upstash or PostHog credentials the pages that need them fail or switch off;
  the rest of the app still runs.

## Environment

Every variable the code reads is listed in `.env.example`, grouped with one-line comments.
`src/lib/env.ts` holds the schema: the required set (Supabase, Tinybird read and ingest, Inngest
keys, Upstash) is checked at startup from `src/instrumentation.ts`. On a
Production deploy a missing one is logged as an error naming it; elsewhere it is a warning.
Tinybird token scopes: `docs/platform/tinybird-tokens.md`. Never commit values; `.env.local` is ignored.

## Scripts

| Command | What |
|---|---|
| `npm run dev` | Dev server (webpack) |
| `npm run build` | Production build |
| `npm test` | Unit tests (vitest, `src/**/__tests__`) |
| `npm run test:coverage` | Unit tests with a v8 coverage report in `coverage/` |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run db:types` | Regenerate `src/types/database.ts` from the local database (`supabase db start`) or `DATABASE_URL` |
| `npm run test:wordpress` | WordPress plugin E2E (needs `npm run wp:up`, Docker) |
| `npm run schema-health` | Check the live schema for regressions (missing callees, open policies) against `scripts/schema-health.baseline.json` |

## CI gates

On every pull request and every push to `main`:

- `tests.yml`: types (`tsc`), lint, `docs:check --strict`, unused code (`knip`), unit tests, a
  production build with placeholder env, `npm audit` for critical advisories, the Tinybird project
  check, the ClickHouse backend tests, and a replay of every migration on an empty database.
- `docker.yml` builds the image and `cloudflare.yml` builds the Worker and checks its size.
- `wordpress-plugin.yml` lints the plugin on PHP 7.4 to 8.4 and runs its end-to-end tests against
  the latest WordPress and SEO plugins, when plugin paths change.
- `fresh-install.yml` installs Orchly on Docker from an empty database every night.

## Observability

Errors from routes, server actions, renders and background jobs go to PostHog Error Tracking, as do
LLM traces for agent chat and runs. There is no Sentry. How errors are captured and where to look:
`docs/platform/observability.md`.

## Docs

Start with `docs/architecture.md`. `docs/README.md` indexes one short doc per feature (`docs/features/`) and per platform area (`docs/platform/`). Update the doc with the code and run `npm run docs:check` to catch stale names.

## Contributing and license

`CONTRIBUTING.md` has the conventions and the checks to run. Security issues go to the address in
`SECURITY.md`, not to public issues.

Copyright (c) 2025-present BrightSumo Technologies (Orchly AI). Orchly is licensed under the GNU
AGPL v3 (`LICENSE`). The WordPress plugin in `wordpress-plugin/` is licensed under the GPL v2 or
later, as its headers state. Third-party components keep their own licenses.
