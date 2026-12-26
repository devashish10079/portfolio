import facts from './portfolio-facts.json' with { type: 'json' };

export type ProjectLink = {
  label: string;
  url: string;
  type: 'live' | 'github';
};

export type PortfolioProject = {
  id: 'pulse' | 'scansift' | 'expense-tracker';
  sectionId: string;
  title: string;
  shortTitle: string;
  type: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  stack: string[];
  workflow: string[];
  caseStudy: {
    problem: string;
    implementation: string;
    challenges: string;
    outcomes: string;
  };
  highlights: string[];
  links: ProjectLink[];
};

export type OpenSourceCategory = 'Code' | 'CI' | 'Tests' | 'Docs';

export type OpenSourcePR = {
  repo: string;
  repoDisplay: string;
  number: number;
  title: string;
  summary: string;
  category: OpenSourceCategory;
  url: string;
  mergedAt: string;
  featured: boolean;
};

export type SkillGroup = {
  id: string;
  title: string;
  skills: string[];
};

export const PROFILE = {
  name: facts.name,
  domain: facts.domain,
  role: facts.role,
  headline:
    'B.Tech AI/ML student building practical web applications, source-backed AI systems and contributing to established open-source projects.',
  email: facts.email,
  githubUrl: facts.githubUrl,
  githubLabel: 'github.com/devashish10079',
  linkedinUrl: facts.linkedinUrl,
  linkedinLabel: 'linkedin.com/in/devashish-kumar-0a8295253',
  leetcodeUrl: facts.leetcodeUrl,
  codeforcesUrl: facts.codeforcesUrl,
  location: facts.location,
  availability: facts.availability,
  education: facts.education,
  certification: facts.certification,
} as const;

export const OPEN_SOURCE_SUMMARY = {
  mergedPRs: facts.openSource.mergedPRs,
  externalProjects: facts.openSource.externalProjects,
  lastUpdated: facts.openSource.lastUpdated,
  githubSearchUrl: facts.openSource.githubSearchUrl,
  note: 'All 27 verified external merged pull requests on GitHub across 11 repositories — distinguishing code fixes, CI improvements, automated tests, and documentation.',
} as const;

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'pulse',
    sectionId: 'project-pulse',
    title: 'Pulse — Open-Source Repository Intelligence',
    shortTitle: 'Pulse',
    type: 'Repository intelligence · Full-stack AI',
    summary:
      'Workspace for evaluating public GitHub repositories with weighted health reports, interactive architecture diagrams, side-by-side comparison, issue exploration, and Gemini-powered Q&A.',
    image: '/images/pulse-comparison.png',
    imageAlt: 'Pulse comparing two public GitHub repositories side by side',
    imageCaption: 'Side-by-side repository comparison showing health scores and coverage.',
    stack: [
      'Next.js',
      'TypeScript',
      'React Flow',
      'ELK.js',
      'Recharts',
      'Gemini API',
      'Vitest',
      'Playwright',
      'GitHub Actions',
    ],
    workflow: [
      'GitHub REST & GraphQL',
      'Health & coverage scoring',
      'ELK.js architecture graph',
      'Streaming Gemini Q&A',
    ],
    caseStudy: {
      problem:
        'Contributors evaluating a repository have to switch across READMEs, source trees, issues, PRs, and releases to judge activity and find a practical entry point.',
      implementation:
        'Built with Next.js App Router, TypeScript, GitHub REST/GraphQL APIs, React Flow + ELK.js diagrams, Recharts analytics, and SSE-streamed Gemini Q&A.',
      challenges:
        'Grounding answers in loaded report context, handling transient AI provider failures with a configurable fallback model plus report-only mode, and bounding in-memory caching without a database.',
      outcomes:
        'Deployed live on Vercel with automated Vitest unit tests, Playwright browser checks, and GitHub Actions CI. Simple metric questions resolve directly from report data.',
    },
    highlights: [
      'Health analytics showing activity, issue responsiveness, contributor activity, release recency, and metric coverage.',
      'Side-by-side comparison for up to three repositories with shareable report links.',
      'Interactive architecture and dependency graph powered by React Flow and ELK.js.',
      'Gemini-powered issue analysis and Q&A with SSE streaming and server-side API keys.',
    ],
    links: [
      { label: 'Live Demo', url: 'https://open-source-wheat.vercel.app/', type: 'live' },
      { label: 'Source Code', url: 'https://github.com/m25devashishmirai/Open-Source', type: 'github' },
    ],
  },
  {
    id: 'scansift',
    sectionId: 'project-scansift',
    title: 'ScanSift — Source-Backed Document Retrieval',
    shortTitle: 'ScanSift',
    type: 'Applied AI · OCR & hybrid retrieval',
    summary:
      'Local search over scanned PDFs using PyMuPDF and Tesseract OCR, combining BM25 keyword search with character-trigram vector retrieval and page-level citations.',
    stack: ['Python', 'PyMuPDF', 'Tesseract OCR', 'BM25', 'TF-IDF', 'Reciprocal Rank Fusion'],
    workflow: [
      'PDF text + OCR fallback',
      'Overlapping page chunks',
      'BM25 + trigram fusion',
      'Cited excerpt & abstention',
    ],
    caseStudy: {
      problem:
        'Scanned study notes and image-only PDFs resist standard text search, while ungrounded LLM summaries risk inventing claims not present in the source.',
      implementation:
        'Python retrieval pipeline using PyMuPDF text extraction, Tesseract OCR fallback, Unicode/hyphenation cleanup, and Reciprocal Rank Fusion over BM25 and character-trigram TF-IDF cosine search.',
      challenges:
        'Tolerating noisy OCR spelling variations while preserving exact page citations and abstaining whenever evidence falls below a heuristic threshold.',
      outcomes:
        'Includes reproducible benchmarks (`benchmark.py` and `run_pipeline.py`) reporting Hit@3, MRR@3, phrase match, and abstention. Both modes scored 100% / 1.000 MRR@3 on the included small synthetic demo handbook (8 answerable, 3 out-of-scope; not a real-world accuracy claim).',
    },
    highlights: [
      'Local OCR processing for image-only and mixed PDFs up to 15 MB and 40 pages.',
      'Hybrid BM25 and character-trigram TF-IDF vector search merged via Reciprocal Rank Fusion.',
      'Extractive answers with clickable source-page references and explicit out-of-scope abstention.',
      'Reproducible evaluation scripts including the COA Unit 1 handwritten notes run.',
    ],
    links: [
      { label: 'Source Code', url: 'https://github.com/devashish10079/scansift', type: 'github' },
    ],
  },
  {
    id: 'expense-tracker',
    sectionId: 'project-expense-tracker',
    title: 'Expense Tracker — Full-Stack Application',
    shortTitle: 'Expense Tracker',
    type: 'Full-stack web · Auth & RBAC',
    summary:
      'Personal expense manager with JWT authentication, bcrypt password hashing, ownership-scoped CRUD, and a role-based administrator dashboard.',
    stack: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
    workflow: [
      'React + Vite frontend',
      'JWT & RBAC middleware',
      'Express CRUD controllers',
      'MongoDB + Mongoose',
    ],
    caseStudy: {
      problem:
        'Multi-user expense tracking requires strict isolation of personal financial records alongside controlled administrative visibility.',
      implementation:
        'React/Vite client connected to a Node.js, Express, and MongoDB/Mongoose REST API with JWT authentication, bcrypt hashing, and role-based route protection.',
      challenges:
        'Blocking administrator role assignment during public signup, handling MongoDB IDs consistently across endpoints, and configuring Vercel SPA routing with a separate Render backend.',
      outcomes:
        'Deployed live with separated frontend/backend hosting, server-side ownership validation, cross-user admin analytics, and documented setup/contribution guides.',
    },
    highlights: [
      'JWT authentication with bcrypt password hashing and protected server-side routes.',
      'Full CRUD workflows enforcing per-user expense ownership.',
      'Admin dashboard with cross-user search, statistics, edit, and delete controls.',
      'Public registration explicitly rejects assigning the administrator role.',
    ],
    links: [
      { label: 'Live Demo', url: 'https://expense-tracker-assignment-4.vercel.app', type: 'live' },
      { label: 'Source Code', url: 'https://github.com/devashish10079/Expense_Tracker-Assignment-4', type: 'github' },
    ],
  },
];

// All 27 verified external merged PRs across 11 external repositories (sorted newest first)
export const OPEN_SOURCE_PRS: OpenSourcePR[] = [
  {
    repo: 'python/cpython',
    repoDisplay: 'CPython',
    number: 164352,
    title: 'gh-164345: Fall back when t-string quote types are exhausted',
    summary: 'Fixed edge-case quote selection fallback in CPython when t-string quote types are exhausted.',
    category: 'Code',
    url: 'https://github.com/python/cpython/pull/164352',
    mergedAt: '23 Dec 2026',
    featured: true,
  },
  {
    repo: 'chartjs/Chart.js',
    repoDisplay: 'Chart.js',
    number: 12638,
    title: 'feat(types): let plugins and chart types add update modes',
    summary: 'Extended TypeScript definitions so plugins and chart types can register custom update modes.',
    category: 'Code',
    url: 'https://github.com/chartjs/Chart.js/pull/12638',
    mergedAt: '21 Dec 2026',
    featured: true,
  },
  {
    repo: 'chartjs/Chart.js',
    repoDisplay: 'Chart.js',
    number: 12622,
    title: 'docs: correct stop and resize behavior',
    summary: 'Aligned Chart.js API documentation with actual stop and resize runtime behavior.',
    category: 'Docs',
    url: 'https://github.com/chartjs/Chart.js/pull/12622',
    mergedAt: '21 Dec 2026',
    featured: false,
  },
  {
    repo: 'chartjs/Chart.js',
    repoDisplay: 'Chart.js',
    number: 12637,
    title: 'fix: update shared element options in direct update modes',
    summary: 'Fixed shared element option synchronization when using direct chart update modes.',
    category: 'Code',
    url: 'https://github.com/chartjs/Chart.js/pull/12637',
    mergedAt: '20 Dec 2026',
    featured: false,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14422,
    title: 'Ignore I/O error results in PendingAction',
    summary: 'Prevented invalid I/O error results from propagating incorrectly inside PendingAction.',
    category: 'Code',
    url: 'https://github.com/apache/trafficserver/pull/14422',
    mergedAt: '18 Dec 2026',
    featured: true,
  },
  {
    repo: 'Leaflet/Leaflet',
    repoDisplay: 'Leaflet',
    number: 10710,
    title: 'Cap automatic flight duration with a maxDuration option',
    summary: 'Added a maxDuration option to bound automatic flyTo animation durations in Leaflet maps.',
    category: 'Code',
    url: 'https://github.com/Leaflet/Leaflet/pull/10710',
    mergedAt: '17 Dec 2026',
    featured: true,
  },
  {
    repo: 'reactpressjs/reactpress',
    repoDisplay: 'ReactPress',
    number: 18,
    title: 'docs: correct Docker ports and startup instructions in both guides',
    summary: 'Fixed mismatched Docker port references and setup steps across both guides.',
    category: 'Docs',
    url: 'https://github.com/reactpressjs/reactpress/pull/18',
    mergedAt: '15 Dec 2026',
    featured: false,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14362,
    title: 'Lock the PluginVC peer read VIO before sizing writes',
    summary: 'Added proper mutex locking on the PluginVC peer read VIO before computing write sizes.',
    category: 'Code',
    url: 'https://github.com/apache/trafficserver/pull/14362',
    mergedAt: '15 Dec 2026',
    featured: true,
  },
  {
    repo: 'reactpressjs/reactpress',
    repoDisplay: 'ReactPress',
    number: 17,
    title: 'fix(ci): publish packages with the same Node 24 runtime as CI',
    summary: 'Aligned release publishing runtime with Node 24 used in CI checks.',
    category: 'CI',
    url: 'https://github.com/reactpressjs/reactpress/pull/17',
    mergedAt: '14 Dec 2026',
    featured: false,
  },
  {
    repo: 'apache/airflow',
    repoDisplay: 'Apache Airflow',
    number: 78790,
    title: 'Fix Amazon Verified Permissions schema links',
    summary: 'Repaired broken schema reference links in Amazon Verified Permissions provider docs.',
    category: 'Docs',
    url: 'https://github.com/apache/airflow/pull/78790',
    mergedAt: '12 Dec 2026',
    featured: false,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14341,
    title: 'Document header_rewrite STATUS evaluation',
    summary: 'Clarified how STATUS conditions are evaluated in header_rewrite documentation.',
    category: 'Docs',
    url: 'https://github.com/apache/trafficserver/pull/14341',
    mergedAt: '11 Dec 2026',
    featured: false,
  },
  {
    repo: 'apache/airflow',
    repoDisplay: 'Apache Airflow',
    number: 78704,
    title: 'Fix broken contributor setup links',
    summary: 'Updated dead internal links in the Apache Airflow contributor setup guide.',
    category: 'Docs',
    url: 'https://github.com/apache/airflow/pull/78704',
    mergedAt: '11 Dec 2026',
    featured: false,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14321,
    title: 'Bind HWLOC affinity on the current thread',
    summary: 'Ensured HWLOC CPU affinity binds accurately to the executing thread.',
    category: 'Code',
    url: 'https://github.com/apache/trafficserver/pull/14321',
    mergedAt: '10 Dec 2026',
    featured: false,
  },
  {
    repo: 'Joshtri/chordcraft',
    repoDisplay: 'ChordCraft',
    number: 55,
    title: 'fix(core): recognize number-first section repeats',
    summary: 'Fixed parser logic to recognize number-first section repeat notation.',
    category: 'Code',
    url: 'https://github.com/Joshtri/chordcraft/pull/55',
    mergedAt: '09 Dec 2026',
    featured: false,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14317,
    title: 'Document TCP_SWAPFAIL_MISS in log filters',
    summary: 'Added missing TCP_SWAPFAIL_MISS result code documentation for log filters.',
    category: 'Docs',
    url: 'https://github.com/apache/trafficserver/pull/14317',
    mergedAt: '08 Dec 2026',
    featured: false,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14297,
    title: 'Fix configuration guide source references',
    summary: 'Corrected broken source-file cross-references in the Traffic Server configuration guide.',
    category: 'Docs',
    url: 'https://github.com/apache/trafficserver/pull/14297',
    mergedAt: '07 Dec 2026',
    featured: false,
  },
  {
    repo: 'Opening-Science/opentwin-synthea',
    repoDisplay: 'opentwin-synthea',
    number: 70,
    title: 'Handle doubled quotes in catalogue CSV fields',
    summary: 'Properly escaped and parsed doubled quote characters in catalogue CSV input.',
    category: 'Code',
    url: 'https://github.com/Opening-Science/opentwin-synthea/pull/70',
    mergedAt: '07 Dec 2026',
    featured: false,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14298,
    title: 'Clarify how to inspect reload status and logs',
    summary: 'Improved documentation on checking Traffic Server reload status and diagnostic logs.',
    category: 'Docs',
    url: 'https://github.com/apache/trafficserver/pull/14298',
    mergedAt: '07 Dec 2026',
    featured: false,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14284,
    title: 'Update Python packages in HTTP/3 build hints',
    summary: 'Updated Python dependency guidance in the HTTP/3 build documentation.',
    category: 'Docs',
    url: 'https://github.com/apache/trafficserver/pull/14284',
    mergedAt: '07 Dec 2026',
    featured: false,
  },
  {
    repo: 'apache/airflow',
    repoDisplay: 'Apache Airflow',
    number: 78290,
    title: 'Clarify Python defaults for Airflow images',
    summary: 'Documented default Python versions more clearly for container image builds.',
    category: 'Docs',
    url: 'https://github.com/apache/airflow/pull/78290',
    mergedAt: '06 Dec 2026',
    featured: false,
  },
  {
    repo: 'reactpressjs/reactpress',
    repoDisplay: 'ReactPress',
    number: 15,
    title: 'fix(web): make article editor controls keyboard accessible',
    summary: 'Improved keyboard operability across article editor toolbar controls.',
    category: 'Code',
    url: 'https://github.com/reactpressjs/reactpress/pull/15',
    mergedAt: '05 Dec 2026',
    featured: false,
  },
  {
    repo: 'OpenAPITools/openapi-generator',
    repoDisplay: 'OpenAPI Generator',
    number: 25983,
    title: 'Remove obsolete Homebrew Java setup instructions',
    summary: 'Removed outdated Homebrew Java installation instructions from contributor docs.',
    category: 'Docs',
    url: 'https://github.com/OpenAPITools/openapi-generator/pull/25983',
    mergedAt: '05 Dec 2026',
    featured: false,
  },
  {
    repo: 'OpenAPITools/openapi-generator',
    repoDisplay: 'OpenAPI Generator',
    number: 25947,
    title: 'Run php-nextgen serializer tests in CI',
    summary: 'Wired php-nextgen serializer unit tests into the continuous integration workflow.',
    category: 'CI',
    url: 'https://github.com/OpenAPITools/openapi-generator/pull/25947',
    mergedAt: '05 Dec 2026',
    featured: false,
  },
  {
    repo: 'reillywalter/win-dev-doctor',
    repoDisplay: 'win-dev-doctor',
    number: 60,
    title: 'Add strict exit status to wdd check',
    summary: 'Added a strict non-zero exit code mode for failing checks in wdd CLI.',
    category: 'Code',
    url: 'https://github.com/reillywalter/win-dev-doctor/pull/60',
    mergedAt: '04 Dec 2026',
    featured: false,
  },
  {
    repo: 'omarelshamy25x/shamy-arabic-nlp',
    repoDisplay: 'shamy-arabic-nlp',
    number: 254,
    title: 'Test default dialect classifier cache reuse',
    summary: 'Added automated tests verifying cache reuse behavior in the default dialect classifier.',
    category: 'Tests',
    url: 'https://github.com/omarelshamy25x/shamy-arabic-nlp/pull/254',
    mergedAt: '04 Dec 2026',
    featured: false,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14226,
    title: 'Fix MAKE_ACTION_RESULT macro precedence',
    summary: 'Corrected operator precedence in MAKE_ACTION_RESULT to prevent macro expansion bugs.',
    category: 'Code',
    url: 'https://github.com/apache/trafficserver/pull/14226',
    mergedAt: '03 Dec 2026',
    featured: false,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14227,
    title: 'Start AIO workers outside assertions',
    summary: 'Moved AIO worker startup out of assertion expressions so release builds keep intended behavior.',
    category: 'Code',
    url: 'https://github.com/apache/trafficserver/pull/14227',
    mergedAt: '03 Dec 2026',
    featured: false,
  },
];

export const HERO_FEATURED_PRS: OpenSourcePR[] = [
  OPEN_SOURCE_PRS.find((p) => p.repo === 'python/cpython' && p.number === 164352)!,
  OPEN_SOURCE_PRS.find((p) => p.repo === 'apache/trafficserver' && p.number === 14422)!,
  OPEN_SOURCE_PRS.find((p) => p.repo === 'chartjs/Chart.js' && p.number === 12638)!,
  OPEN_SOURCE_PRS.find((p) => p.repo === 'Leaflet/Leaflet' && p.number === 10710)!,
];

export const OPEN_SOURCE_REPOS: Array<{ repo: string; label: string; count: number }> = Array.from(
  OPEN_SOURCE_PRS.reduce((map, pr) => {
    const existing = map.get(pr.repo);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(pr.repo, { repo: pr.repo, label: pr.repoDisplay, count: 1 });
    }
    return map;
  }, new Map<string, { repo: string; label: string; count: number }>())
    .values()
).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

export const COMPETITIVE_PROGRAMMING = {
  title: 'DSA & Competitive Programming',
  summary:
    'Ongoing algorithmic practice in C++ covering data structures, complexity analysis, and timed contests across LeetCode, Codeforces, and CodeChef.',
  profiles: [
    { label: 'LeetCode', url: facts.leetcodeUrl },
    { label: 'Codeforces', url: facts.codeforcesUrl },
    { label: 'CodeChef (profile link pending)', url: null as string | null },
  ],
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend & Web',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT & RBAC'],
  },
  {
    id: 'ai',
    title: 'Applied AI & Retrieval',
    skills: ['Python', 'RAG Pipelines', 'Tesseract OCR', 'BM25 & Hybrid Search'],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'Supabase'],
  },
  {
    id: 'testing',
    title: 'Testing & CI',
    skills: ['GitHub Actions', 'Vitest', 'Playwright', 'Git'],
  },
  {
    id: 'foundations',
    title: 'Core Foundations',
    skills: ['C++', 'Data Structures & Algorithms', 'OOP'],
  },
];

function matchProject(text: string): PortfolioProject | null {
  if (/\bpulse\b|repository intelligence|repo health|open-source-wheat/.test(text)) {
    return PROJECTS.find((p) => p.id === 'pulse') ?? null;
  }
  if (/scansift|\bocr\b|\bpdf\b|bm25|hybrid retrieval|document retrieval/.test(text)) {
    return PROJECTS.find((p) => p.id === 'scansift') ?? null;
  }
  if (/expense\s*tracker|\brbac\b|admin dashboard|assignment-4/.test(text)) {
    return PROJECTS.find((p) => p.id === 'expense-tracker') ?? null;
  }
  return null;
}

export function buildLocalPortfolioAnswer(
  question: string,
  lastProjectId?: string | null
): {
  answer: string;
  sourceHref: string;
  sourceLabel: string;
  projectId: string | null;
} {
  const t = question.trim().toLowerCase();
  const explicitProject = matchProject(t);

  // 1. Explicit removed-project notice
  if (/truckmate|truck mate/.test(t)) {
    return {
      answer:
        'TruckMate is no longer featured. Current projects are Pulse (repository intelligence), ScanSift (OCR & hybrid document retrieval), and Expense Tracker (full-stack RBAC app).',
      sourceHref: '#projects',
      sourceLabel: 'View featured projects',
      projectId: null,
    };
  }

  // 2. Explicit disclaimers (no invented commercial stats)
  if (/\b(revenue|salary|pricing|users|metrics|impact)\b/.test(t)) {
    return {
      answer:
        'This portfolio publishes verified features, merged PRs, and documented benchmark methodology (like ScanSift’s synthetic demo run) rather than invented commercial metrics.',
      sourceHref: '#projects',
      sourceLabel: 'View case studies',
      projectId: null,
    };
  }

  // 3. Explicit Contact intent (MUST override any previous project context)
  if (/contact|email|mail|reach out|get in touch|linkedin|where.*located|location|how can i contact/.test(t)) {
    return {
      answer: `Email: ${PROFILE.email} · GitHub: ${PROFILE.githubUrl} · LinkedIn: ${PROFILE.linkedinUrl} (${PROFILE.location}).`,
      sourceHref: '#contact',
      sourceLabel: 'Go to Contact section',
      projectId: null,
    };
  }

  // 4. Explicit Education / CGPA intent
  if (/cgpa|grade|gpa|graduat|2029|mirai|education|college|university|degree|study|certif|coursera/.test(t)) {
    return {
      answer: `${PROFILE.education.degree}, ${PROFILE.education.institution} — expected graduation ${PROFILE.education.expectedGraduation}, CGPA ${PROFILE.education.cgpa}. Certification: ${PROFILE.certification.title} (${PROFILE.certification.issuer}).`,
      sourceHref: '#education',
      sourceLabel: 'View Education',
      projectId: null,
    };
  }

  // 5. Explicit Internship / Availability intent
  if (/intern|hire|opportunit|collaborat|available|availability|open to/.test(t)) {
    return {
      answer: `${PROFILE.availability}. I focus on full-stack web engineering (React, Next.js, TypeScript, Node.js), applied AI retrieval (Python, RAG, OCR), and open-source work.`,
      sourceHref: '#contact',
      sourceLabel: 'Discuss an opportunity',
      projectId: null,
    };
  }

  // 6. Explicit Open Source intent
  if (/open[- ]?source|\boss\b|merged|pull request|\bprs?\b|apache|traffic server|cpython|chart\.js|leaflet|openapi|reactpress|airflow/.test(t)) {
    return {
      answer: `${OPEN_SOURCE_SUMMARY.mergedPRs} merged PRs across ${OPEN_SOURCE_SUMMARY.externalProjects} external projects (updated ${OPEN_SOURCE_SUMMARY.lastUpdated}), including CPython (#164352), Apache Traffic Server (10 PRs, e.g., #14422, #14362), Chart.js (#12638, #12637), Leaflet (#10710), OpenAPI Generator (#25947), ReactPress (#17, #15), and Apache Airflow (#78790, #78704).`,
      sourceHref: '#open-source',
      sourceLabel: 'Explore Open Source',
      projectId: null,
    };
  }

  // 7. Explicit Competitive Programming intent
  if (/competitive|\bdsa\b|leetcode|codeforces|codechef|algorithm/.test(t)) {
    return {
      answer: `C++ DSA and contest practice across LeetCode (${PROFILE.leetcodeUrl}), Codeforces (${PROFILE.codeforcesUrl}), and CodeChef.`,
      sourceHref: '#competitive-programming',
      sourceLabel: 'View CP profiles',
      projectId: null,
    };
  }

  // 8. Explicit project mention (always switches context to the newly named project)
  if (explicitProject) {
    if (/stack|technolog|built with|tools|framework|language/.test(t)) {
      return {
        answer: `${explicitProject.shortTitle} uses ${explicitProject.stack.join(', ')}.`,
        sourceHref: `#${explicitProject.sectionId}`,
        sourceLabel: `Jump to ${explicitProject.shortTitle}`,
        projectId: explicitProject.id,
      };
    }
    const linksText = explicitProject.links.map((l) => `${l.label}: ${l.url}`).join(' · ');
    return {
      answer: `${explicitProject.title} — ${explicitProject.summary} Stack: ${explicitProject.stack.join(', ')}. ${linksText}`,
      sourceHref: `#${explicitProject.sectionId}`,
      sourceLabel: `Jump to ${explicitProject.shortTitle}`,
      projectId: explicitProject.id,
    };
  }

  // 9. Ambiguous follow-up about the previously discussed project (requires pronoun or follow-up phrasing)
  const previousProject = lastProjectId
    ? PROJECTS.find((p) => p.id === lastProjectId) ?? null
    : null;
  const refersToPrevious = /\b(it|its|that|this project|this one)\b|^(tell me more|more details|and the stack|its stack)/.test(t);

  if (previousProject && refersToPrevious) {
    if (/stack|technolog|built with|tools|framework|language|use/.test(t)) {
      return {
        answer: `${previousProject.shortTitle} is built with ${previousProject.stack.join(', ')}.`,
        sourceHref: `#${previousProject.sectionId}`,
        sourceLabel: `Jump to ${previousProject.shortTitle}`,
        projectId: previousProject.id,
      };
    }
    return {
      answer: `${previousProject.shortTitle}: ${previousProject.caseStudy.implementation} Challenges: ${previousProject.caseStudy.challenges}`,
      sourceHref: `#${previousProject.sectionId}`,
      sourceLabel: `Jump to ${previousProject.shortTitle}`,
      projectId: previousProject.id,
    };
  }

  // 10. General Skills intent
  if (/skill|stack|technolog|framework|language|test|ci/.test(t)) {
    return {
      answer:
        'Core skills: React, Next.js, TypeScript, Node.js, Express, REST APIs, Python, RAG & OCR retrieval, PostgreSQL, MongoDB, GitHub Actions, Vitest, and Playwright.',
      sourceHref: '#skills',
      sourceLabel: 'View Skills',
      projectId: null,
    };
  }

  // 11. General Projects overview
  if (/project|work|build|portfolio/.test(t)) {
    return {
      answer:
        'Featured projects: Pulse (repository intelligence, live on Vercel), ScanSift (local OCR + hybrid BM25/vector retrieval), and Expense Tracker (full-stack JWT & RBAC app).',
      sourceHref: '#projects',
      sourceLabel: 'View Projects',
      projectId: null,
    };
  }

  // 12. Fallback
  return {
    answer:
      'I answer from verified portfolio information. Try asking about Pulse, ScanSift, Expense Tracker, my 27 merged open-source PRs, skills, education, internship availability, or contact details.',
    sourceHref: '#open-source',
    sourceLabel: 'Explore portfolio',
    projectId: null,
  };
}
