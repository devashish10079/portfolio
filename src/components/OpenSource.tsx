import { useMemo, useState } from 'react';
import { ExternalLink, GitMerge, Github, ChevronDown, ChevronUp } from 'lucide-react';
import {
  OPEN_SOURCE_PRS,
  OPEN_SOURCE_REPOS,
  OPEN_SOURCE_SUMMARY,
  type OpenSourceCategory,
} from '@/data/portfolio';

const CATEGORY_FILTERS: Array<'All' | OpenSourceCategory> = ['All', 'Code', 'CI', 'Tests', 'Docs'];

const OpenSource = () => {
  const [category, setCategory] = useState<'All' | OpenSourceCategory>('All');
  const [repoFilter, setRepoFilter] = useState<string>('all');
  const [expanded, setExpanded] = useState(false);

  const isFiltered = category !== 'All' || repoFilter !== 'all';

  const matchingPRs = useMemo(() => {
    return OPEN_SOURCE_PRS.filter((pr) => {
      const catOk = category === 'All' || pr.category === category;
      const repoOk = repoFilter === 'all' || pr.repo === repoFilter;
      return catOk && repoOk;
    });
  }, [category, repoFilter]);

  const visiblePRs = useMemo(() => {
    if (isFiltered || expanded) return matchingPRs;
    return matchingPRs.filter((pr) => pr.featured);
  }, [matchingPRs, isFiltered, expanded]);

  const hiddenCount = matchingPRs.length - visiblePRs.length;

  return (
    <section id="open-source" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="cin-kicker block mb-3">OPEN SOURCE</span>
              <h2 className="text-3xl md:text-5xl font-bold text-gradient tracking-tight">
                Upstream Contributions
              </h2>
              <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed">
                {OPEN_SOURCE_SUMMARY.note}
              </p>
            </div>
            <a
              href={OPEN_SOURCE_SUMMARY.githubSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors self-start md:self-auto shrink-0"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              All 27 merged PRs
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Concise editorial summary bar */}
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4 border-y border-border py-5 mb-8">
            <div className="flex items-baseline gap-2.5">
              <span className="text-3xl font-bold text-primary tracking-tight">
                {OPEN_SOURCE_SUMMARY.mergedPRs}
              </span>
              <span className="text-sm text-muted-foreground">merged pull requests</span>
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-3xl font-bold text-foreground tracking-tight">
                {OPEN_SOURCE_SUMMARY.externalProjects}
              </span>
              <span className="text-sm text-muted-foreground">external repositories</span>
            </div>
            <span className="text-xs text-muted-foreground md:ml-auto">
              Last verified: {OPEN_SOURCE_SUMMARY.lastUpdated}
            </span>
          </div>

          {/* Category + Repository filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter pull requests by category"
            >
              {CATEGORY_FILTERS.map((item) => {
                const active = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    aria-pressed={active}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      active
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border text-muted-foreground hover:border-primary/60 hover:text-foreground'
                    }`}
                  >
                    {item === 'Docs' ? 'Documentation' : item}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <label htmlFor="oss-repo-filter" className="text-xs text-muted-foreground shrink-0">
                Repository
              </label>
              <select
                id="oss-repo-filter"
                value={repoFilter}
                onChange={(e) => setRepoFilter(e.target.value)}
                className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs text-foreground focus:border-primary focus:outline-none"
              >
                <option value="all">All 11 repositories</option>
                {OPEN_SOURCE_REPOS.map((r) => (
                  <option key={r.repo} value={r.repo}>
                    {r.label} ({r.count})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Editorial PR list */}
          <div className="rounded-2xl border border-border divide-y divide-border overflow-hidden bg-card/40">
            {visiblePRs.length === 0 ? (
              <div className="px-6 py-10 text-center text-sm text-muted-foreground">
                No merged pull requests match the selected filters.{' '}
                <button
                  type="button"
                  onClick={() => {
                    setCategory('All');
                    setRepoFilter('all');
                  }}
                  className="text-primary underline underline-offset-4"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              visiblePRs.map((pr) => (
                <a
                  key={`${pr.repo}-${pr.number}`}
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col md:flex-row md:items-center gap-3 md:gap-6 px-5 py-4 md:px-6 md:py-4.5 hover:bg-primary/5 transition-colors"
                >
                  <div className="flex items-center gap-3 md:w-[220px] shrink-0">
                    <GitMerge className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <div>
                      <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                        {pr.repoDisplay}
                      </div>
                      <div className="text-xs text-muted-foreground font-mono">
                        #{pr.number} · {pr.mergedAt}
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="text-sm md:text-[15px] font-medium text-foreground">
                      {pr.title}
                    </div>
                    <p className="text-xs md:text-sm text-muted-foreground mt-0.5 leading-relaxed">
                      {pr.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-start md:self-center">
                    <span className={`oss-tag oss-tag-${pr.category.toLowerCase()}`}>
                      {pr.category}
                    </span>
                    <ExternalLink
                      className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))
            )}
          </div>

          {/* Expand / collapse control */}
          {!isFiltered && matchingPRs.length > 5 && (
            <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
              <span className="text-xs text-muted-foreground">
                Showing {visiblePRs.length} of {matchingPRs.length} verified external merged PRs
              </span>
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                {expanded ? (
                  <>
                    Show top 5 contributions
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    View all {matchingPRs.length} contributions (+{hiddenCount} more)
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default OpenSource;
