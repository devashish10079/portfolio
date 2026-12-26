import { useState } from 'react';
import { ExternalLink, GitMerge, Github } from 'lucide-react';
import {
  OPEN_SOURCE_HIGHLIGHTS,
  OPEN_SOURCE_PRS,
  OPEN_SOURCE_SUMMARY,
  PROFILE,
  type OpenSourceCategory,
} from '@/data/portfolio';

const FILTERS: Array<'Featured' | 'All' | OpenSourceCategory> = [
  'Featured',
  'All',
  'Code',
  'CI',
  'Tests',
  'Docs',
];

const OpenSource = () => {
  const [filter, setFilter] = useState<'Featured' | 'All' | OpenSourceCategory>('Featured');

  const visiblePRs = OPEN_SOURCE_PRS.filter((pr) => {
    if (filter === 'Featured') return pr.priority;
    if (filter === 'All') return true;
    return pr.category === filter;
  });

  return (
    <section id="open-source" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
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
              href={`${PROFILE.githubUrl}?tab=overview`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors self-start md:self-auto"
            >
              <Github className="w-4 h-4" />
              View on GitHub
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Verified snapshot band */}
          <div className="grid md:grid-cols-[auto_auto_1fr] gap-6 items-center rounded-2xl border border-border bg-card/60 p-6 md:p-8 mb-10">
            <div className="pr-0 md:pr-8 md:border-r md:border-border">
              <div className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
                {OPEN_SOURCE_SUMMARY.mergedPRs}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Merged pull requests</div>
            </div>
            <div className="pr-0 md:pr-8 md:border-r md:border-border">
              <div className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                {OPEN_SOURCE_SUMMARY.externalProjects}
              </div>
              <div className="text-sm text-muted-foreground mt-1">External projects</div>
            </div>
            <div className="flex flex-wrap gap-2">
              {OPEN_SOURCE_HIGHLIGHTS.map((item) => (
                <span
                  key={item}
                  className="text-xs font-medium px-3 py-1.5 rounded-full border border-border bg-background/60 text-foreground/90"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Filter controls */}
          <div className="flex flex-wrap items-center gap-2 mb-6" role="group" aria-label="Filter pull requests by category">
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={active}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border text-muted-foreground hover:border-primary/60 hover:text-foreground'
                  }`}
                >
                  {item}
                </button>
              );
            })}
            <span className="text-xs text-muted-foreground ml-auto">
              Showing {visiblePRs.length} of {OPEN_SOURCE_PRS.length} highlighted PRs
            </span>
          </div>

          {/* PR editorial list */}
          <div className="rounded-2xl border border-border divide-y divide-border overflow-hidden bg-card/40">
            {visiblePRs.map((pr) => (
              <a
                key={`${pr.repo}-${pr.number}`}
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col md:flex-row md:items-center gap-3 md:gap-6 px-5 py-4 md:px-6 md:py-5 hover:bg-primary/5 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-[210px] shrink-0">
                  <GitMerge className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      {pr.repoDisplay}
                    </div>
                    <div className="text-xs text-muted-foreground font-mono">
                      #{pr.number} · Merged {pr.mergedAt}
                    </div>
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="text-sm md:text-base font-medium text-foreground">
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
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OpenSource;
