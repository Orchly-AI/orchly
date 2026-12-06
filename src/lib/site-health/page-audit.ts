/**
 * Site Health's part of one page's detail (lib/pages/detail.ts): the page's latest audit, whether
 * it is in the audit list, and the agent that fixes a failed check. Types only, so the browser can
 * use them; read by the enricher in lib/site-health/page-detail.ts.
 */
import type { FixAgent, PageScores } from './types';
import type { PageSpeed } from './pagespeed';

export interface FailedCheck {
  id: string;
  name: string;
  pillar: string;
  category: string;
  severity: 'critical' | 'warning' | 'observation';
  why: string;
  fix: string;
  /** The Site Health issue this failure belongs to, for "open in Site Health". */
  issueId: string | null;
  /** What was measured, when the check recorded it. */
  value: unknown;
  /** 'none' means there is nothing to change on the page (a measurement), so no Fix button. */
  fixKind: string;
}

export interface PageAudit {
  crawlId: number;
  fetchedAt: string;
  url: string;
  statusCode: number;
  redirectTarget: string | null;
  indexable: boolean;
  canonical: string | null;
  robots: string[];
  depth: number | null;
  inLinks: number;
  title: string;
  metaDescription: string;
  h1: string;
  h1Count: number;
  headings: { level: number; text: string }[];
  wordCount: number;
  schemaTypes: string[];
  linksInternal: number;
  linksExternal: number;
  imagesTotal: number;
  imagesMissingAlt: number;
  responseTimeMs: number;
  bytes: number;
  lang: string;
  publishedAt: string | null;
  modifiedAt: string | null;
  healthScore: number | null;
  issues: { critical: number; warning: number; observation: number };
  /** The content analysis (answer-first, quotable sentences, entities, missing subtopics...). */
  analysis: Record<string, unknown> | null;
  failed: FailedCheck[];
  /** Search, AI answers and per-pillar scores; null for crawls from before they were stored. */
  scores: PageScores | null;
  /** The latest PageSpeed runs on this page, mobile and desktop (this audit or the one before). */
  pagespeed: PageSpeed | null;
  /** The same page in the audit before, for "since the last audit". */
  previous: { crawlId: number; fetchedAt: string; wordCount: number; healthScore: number | null; linksInternal: number; linksExternal: number; inLinks: number; issues: number } | null;
}

/** Whether a Site Health site is set up, and whether this page is pinned into it. */
interface PageAuditSite {
  siteId: string;
  pinned: boolean;
  hasCrawl: boolean;
}

/** The workspace's Site Health site: its latest finished crawl and the one before it. */
interface AuditContext {
  siteId: string;
  rootUrl: string;
  latestCrawlId: number | null;
  previousCrawlId: number | null;
}

declare module '@/lib/pages/detail' {
  interface PageDetailExtensions {
    audit: PageAudit | null;
    auditSite: PageAuditSite | null;
    /** The agent a failed check's "Fix with agent" opens (Site Health's fixer), if it exists. */
    fixAgent: FixAgent | null;
  }
}

declare module '@/lib/pages/extensions' {
  interface WorkspaceContextExtensions {
    audit: AuditContext | null;
  }
}

// Site Health's source in Page 360 (its columns are registered from ee/). Declared here with the rest
// of Site Health's part of the page detail, so Page 360 type-checks without ee/.
declare module '@/lib/pages/fields' {
  interface SourceExtensions {
    health: true;
  }
}
