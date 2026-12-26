export type ProjectLink = {
  label: string;
  url: string;
  type: 'live' | 'github';
};

export type PortfolioProject = {
  id: 'pulse' | 'scansift' | 'expense-tracker';
  title: string;
  shortTitle: string;
  type: string;
  summary: string;
  image?: string;
  imageAlt?: string;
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
  priority: boolean;
};

export type SkillGroup = {
  id: string;
  title: string;
  skills: string[];
};

export const PROFILE = {
  name: 'Devashish',
  domain: 'devashish.codes',
  role: 'Full-Stack Developer · Applied AI · Open Source',
  headline:
    'B.Tech AI/ML student building practical web applications, source-backed AI systems and contributing to established open-source projects.',
  email: 'devashish10079@gmail.com',
  githubUrl: 'https://github.com/devashish10079',
  githubLabel: 'github.com/devashish10079',
  linkedinUrl: 'https://linkedin.com/in/devashish-kumar-0a8295253/',
  linkedinLabel: 'linkedin.com/in/devashish-kumar-0a8295253',
  location: 'Bareilly, Uttar Pradesh, India',
  availability: 'Open to remote internships and applied engineering collaborations',
  education: {
    degree: 'B.Tech in Artificial Intelligence & Machine Learning',
    institution: 'Mirai School of Technology',
    expectedGraduation: '2029',
    cgpa: '8.5/10 (first year)',
  },
  certification: {
    title: 'Foundations: Data, Data, Everywhere',
    issuer: 'Google / Coursera',
  },
} as const;

export const OPEN_SOURCE_SUMMARY = {
  mergedPRs: 27,
  externalProjects: 11,
  note: 'Verified external merged pull requests on GitHub across Apache Traffic Server, CPython, Chart.js, Leaflet, OpenAPI Generator, ReactPress, Apache Airflow, and 4 additional repositories.',
} as const;

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'pulse',
    title: 'Pulse — Open-Source Repository Intelligence',
    shortTitle: 'Pulse',
    type: 'Repository intelligence · Full-stack AI',
    summary:
      'Analyze public GitHub repositories with health reports, interactive architecture diagrams, side-by-side comparison, issue exploration, and Gemini-powered Q&A.',
    image: '/images/pulse-comparison.png',
    imageAlt: 'Pulse comparing two public GitHub repositories side by side',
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
        'Contributors evaluating a public repository have to jump across READMEs, source trees, issues, pull requests, and releases to judge project health and locate where to start.',
      implementation:
        'Built a Next.js App Router and TypeScript workspace that aggregates GitHub REST/GraphQL data, renders weighted health scores with coverage visibility, compares up to three repositories side by side, builds interactive architecture/dependency views with React Flow and ELK.js, and streams Gemini responses via Server-Sent Events.',
      challenges:
        'Keeping responses grounded in available repository data, handling transient AI provider failures with a configurable fallback model plus basic report-only mode, and bounding in-memory caching without requiring a database.',
      outcomes:
        'Deployed live on Vercel with automated Vitest unit tests, Playwright browser checks, and GitHub Actions CI. Straightforward metric questions resolve directly from loaded report data before invoking the model.',
    },
    highlights: [
      'Repository health analytics showing activity, issue responsiveness, contributor activity, release recency, and metric coverage.',
      'Side-by-side comparison for up to three public repositories with shareable report links.',
      'Interactive architecture and dependency explorer powered by React Flow and ELK.js.',
      'Gemini-powered issue analysis and Q&A with SSE streaming, fallback model support, and server-side API keys.',
    ],
    links: [
      { label: 'Live Demo', url: 'https://open-source-wheat.vercel.app/', type: 'live' },
      { label: 'Source Code', url: 'https://github.com/m25devashishmirai/Open-Source', type: 'github' },
    ],
  },
  {
    id: 'scansift',
    title: 'ScanSift — Source-Backed Document Retrieval',
    shortTitle: 'ScanSift',
    type: 'Applied AI · OCR & hybrid retrieval',
    summary:
      'Search scanned PDFs locally using PyMuPDF and Tesseract OCR, combining BM25 keyword search with character-trigram vector retrieval and page-level citations.',
    stack: ['Python', 'PyMuPDF', 'Tesseract OCR', 'BM25', 'TF-IDF', 'Reciprocal Rank Fusion'],
    workflow: [
      'PDF text + OCR fallback',
      'Overlapping page chunks',
      'BM25 + trigram fusion',
      'Cited excerpt & abstention',
    ],
    caseStudy: {
      problem:
        'Scanned study notes and image-only PDFs cannot be searched reliably with standard text extraction, and LLM-generated summaries risk inventing unsupported claims.',
      implementation:
        'Implemented an extractive retrieval pipeline in Python that reads embedded text with PyMuPDF, rasterizes scan-like pages for Tesseract OCR, normalizes Unicode and hyphenated line breaks, and fuses BM25 with character-trigram TF-IDF cosine search via Reciprocal Rank Fusion.',
      challenges:
        'Handling noisy OCR spelling variations while preserving exact source-page citations and refusing to answer when evidence falls below a heuristic threshold.',
      outcomes:
        'Includes a reproducible benchmark (`benchmark.py` and `run_pipeline.py`) covering answerable and out-of-scope questions with Hit@3, MRR@3, phrase match, and abstention reporting. On the included synthetic 8-answerable / 3-out-of-scope demo handbook, both modes achieved 100% Hit@3, phrase match, abstention, and 1.000 MRR@3 (small demo dataset, not a real-world accuracy claim).',
    },
    highlights: [
      'Local OCR processing for image-only and mixed PDFs up to 15 MB and 40 pages.',
      'Hybrid BM25 and character-trigram TF-IDF vector search merged using Reciprocal Rank Fusion.',
      'Extractive answers with clickable source-page references and explicit out-of-scope abstention.',
      'Reproducible evaluation scripts and captured COA Unit 1 handwritten notes benchmark.',
    ],
    links: [
      { label: 'Source Code', url: 'https://github.com/devashish10079/scansift', type: 'github' },
    ],
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker — Full-Stack Application',
    shortTitle: 'Expense Tracker',
    type: 'Full-stack web · Auth & RBAC',
    summary:
      'Full-stack personal expense manager with JWT authentication, bcrypt password hashing, per-user ownership checks, and a role-based admin dashboard.',
    stack: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
    workflow: [
      'React + Vite frontend',
      'JWT & RBAC middleware',
      'Express CRUD controllers',
      'MongoDB + Mongoose',
    ],
    caseStudy: {
      problem:
        'Tracking personal expenses safely requires strict separation between user-owned records and privileged administrative oversight across accounts.',
      implementation:
        'Built a React/Vite frontend paired with a Node.js, Express, and MongoDB/Mongoose REST API supporting registration, login, expense CRUD, cross-user admin analytics, search, and protected routes.',
      challenges:
        'Preventing privilege escalation during public signup, handling MongoDB document IDs reliably across routes, and configuring Vercel SPA routing alongside a Render-hosted backend.',
      outcomes:
        'Deployed with separate Vercel frontend and Render backend environments, bcrypt password hashing, server-side authorization middleware, and documented setup/contribution guidelines.',
    },
    highlights: [
      'JWT-based authentication with bcrypt password hashing and server-side route protection.',
      'Full CRUD workflows with strict expense ownership validation for standard users.',
      'Role-based administrator dashboard with cross-user search, statistics, edit, and delete controls.',
      'Public registration explicitly blocks assigning the administrator role.',
    ],
    links: [
      { label: 'Live Demo', url: 'https://expense-tracker-assignment-4.vercel.app', type: 'live' },
      { label: 'Source Code', url: 'https://github.com/devashish10079/Expense_Tracker-Assignment-4', type: 'github' },
    ],
  },
];

export const OPEN_SOURCE_PRS: OpenSourcePR[] = [
  {
    repo: 'python/cpython',
    repoDisplay: 'CPython',
    number: 164352,
    title: 'Fall back when t-string quote types are exhausted',
    summary: 'Fixed edge-case handling in Python string quote selection when t-string quote options are exhausted.',
    category: 'Code',
    url: 'https://github.com/python/cpython/pull/164352',
    mergedAt: 'Dec 2026',
    priority: true,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14422,
    title: 'Ignore I/O error results in PendingAction',
    summary: 'Prevented invalid I/O error results from propagating incorrectly inside PendingAction.',
    category: 'Code',
    url: 'https://github.com/apache/trafficserver/pull/14422',
    mergedAt: 'Dec 2026',
    priority: true,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14362,
    title: 'Lock the PluginVC peer read VIO before sizing writes',
    summary: 'Added proper mutex locking on the PluginVC peer read VIO before computing write sizes.',
    category: 'Code',
    url: 'https://github.com/apache/trafficserver/pull/14362',
    mergedAt: 'Dec 2026',
    priority: true,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14321,
    title: 'Bind HWLOC affinity on the current thread',
    summary: 'Ensured HWLOC CPU affinity binds accurately to the executing thread.',
    category: 'Code',
    url: 'https://github.com/apache/trafficserver/pull/14321',
    mergedAt: 'Dec 2026',
    priority: true,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14226,
    title: 'Fix MAKE_ACTION_RESULT macro precedence',
    summary: 'Corrected operator precedence in MAKE_ACTION_RESULT to avoid subtle macro expansion bugs.',
    category: 'Code',
    url: 'https://github.com/apache/trafficserver/pull/14226',
    mergedAt: 'Dec 2026',
    priority: false,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14227,
    title: 'Start AIO workers outside assertions',
    summary: 'Moved AIO worker startup out of assertion expressions so release builds keep intended behavior.',
    category: 'Code',
    url: 'https://github.com/apache/trafficserver/pull/14227',
    mergedAt: 'Dec 2026',
    priority: false,
  },
  {
    repo: 'apache/trafficserver',
    repoDisplay: 'Apache Traffic Server',
    number: 14341,
    title: 'Document header_rewrite STATUS evaluation',
    summary: 'Clarified how STATUS conditions are evaluated in header_rewrite documentation.',
    category: 'Docs',
    url: 'https://github.com/apache/trafficserver/pull/14341',
    mergedAt: 'Dec 2026',
    priority: false,
  },
  {
    repo: 'chartjs/Chart.js',
    repoDisplay: 'Chart.js',
    number: 12638,
    title: 'Let plugins and chart types add update modes',
    summary: 'Extended TypeScript definitions so plugins and chart types can register custom update modes.',
    category: 'Code',
    url: 'https://github.com/chartjs/Chart.js/pull/12638',
    mergedAt: 'Dec 2026',
    priority: true,
  },
  {
    repo: 'chartjs/Chart.js',
    repoDisplay: 'Chart.js',
    number: 12637,
    title: 'Update shared element options in direct update modes',
    summary: 'Fixed shared element option synchronization when using direct chart update modes.',
    category: 'Code',
    url: 'https://github.com/chartjs/Chart.js/pull/12637',
    mergedAt: 'Dec 2026',
    priority: true,
  },
  {
    repo: 'chartjs/Chart.js',
    repoDisplay: 'Chart.js',
    number: 12622,
    title: 'Correct stop and resize behavior docs',
    summary: 'Aligned Chart.js API documentation with actual stop and resize runtime behavior.',
    category: 'Docs',
    url: 'https://github.com/chartjs/Chart.js/pull/12622',
    mergedAt: 'Dec 2026',
    priority: false,
  },
  {
    repo: 'Leaflet/Leaflet',
    repoDisplay: 'Leaflet',
    number: 10710,
    title: 'Cap automatic flight duration with a maxDuration option',
    summary: 'Added a maxDuration option to bound automatic flyTo animation lengths in Leaflet maps.',
    category: 'Code',
    url: 'https://github.com/Leaflet/Leaflet/pull/10710',
    mergedAt: 'Dec 2026',
    priority: true,
  },
  {
    repo: 'OpenAPITools/openapi-generator',
    repoDisplay: 'OpenAPI Generator',
    number: 25947,
    title: 'Run php-nextgen serializer tests in CI',
    summary: 'Wired php-nextgen serializer unit tests into the continuous integration workflow.',
    category: 'CI',
    url: 'https://github.com/OpenAPITools/openapi-generator/pull/25947',
    mergedAt: 'Dec 2026',
    priority: true,
  },
  {
    repo: 'OpenAPITools/openapi-generator',
    repoDisplay: 'OpenAPI Generator',
    number: 25983,
    title: 'Remove obsolete Homebrew Java setup instructions',
    summary: 'Cleaned up outdated Homebrew Java installation steps from contributor documentation.',
    category: 'Docs',
    url: 'https://github.com/OpenAPITools/openapi-generator/pull/25983',
    mergedAt: 'Dec 2026',
    priority: false,
  },
  {
    repo: 'reactpressjs/reactpress',
    repoDisplay: 'ReactPress',
    number: 17,
    title: 'Publish packages with the same Node 24 runtime as CI',
    summary: 'Aligned release publishing runtime with Node 24 used in CI checks.',
    category: 'CI',
    url: 'https://github.com/reactpressjs/reactpress/pull/17',
    mergedAt: 'Dec 2026',
    priority: true,
  },
  {
    repo: 'reactpressjs/reactpress',
    repoDisplay: 'ReactPress',
    number: 15,
    title: 'Make article editor controls keyboard accessible',
    summary: 'Improved keyboard operability across article editor toolbar controls.',
    category: 'Code',
    url: 'https://github.com/reactpressjs/reactpress/pull/15',
    mergedAt: 'Dec 2026',
    priority: true,
  },
  {
    repo: 'reactpressjs/reactpress',
    repoDisplay: 'ReactPress',
    number: 18,
    title: 'Correct Docker ports and startup instructions',
    summary: 'Fixed mismatched Docker port references and setup steps across both guides.',
    category: 'Docs',
    url: 'https://github.com/reactpressjs/reactpress/pull/18',
    mergedAt: 'Dec 2026',
    priority: false,
  },
  {
    repo: 'apache/airflow',
    repoDisplay: 'Apache Airflow',
    number: 78790,
    title: 'Fix Amazon Verified Permissions schema links',
    summary: 'Repaired broken schema reference links in Amazon Verified Permissions provider documentation.',
    category: 'Docs',
    url: 'https://github.com/apache/airflow/pull/78790',
    mergedAt: 'Dec 2026',
    priority: true,
  },
  {
    repo: 'apache/airflow',
    repoDisplay: 'Apache Airflow',
    number: 78704,
    title: 'Fix broken contributor setup links',
    summary: 'Updated dead internal links in the Apache Airflow contributor setup guide.',
    category: 'Docs',
    url: 'https://github.com/apache/airflow/pull/78704',
    mergedAt: 'Dec 2026',
    priority: true,
  },
  {
    repo: 'apache/airflow',
    repoDisplay: 'Apache Airflow',
    number: 78290,
    title: 'Clarify Python defaults for Airflow images',
    summary: 'Documented default Python versions more clearly for container image builds.',
    category: 'Docs',
    url: 'https://github.com/apache/airflow/pull/78290',
    mergedAt: 'Dec 2026',
    priority: false,
  },
  {
    repo: 'omarelshamy25x/shamy-arabic-nlp',
    repoDisplay: 'shamy-arabic-nlp',
    number: 254,
    title: 'Test default dialect classifier cache reuse',
    summary: 'Added automated tests verifying cache reuse behavior in the default dialect classifier.',
    category: 'Tests',
    url: 'https://github.com/omarelshamy25x/shamy-arabic-nlp/pull/254',
    mergedAt: 'Dec 2026',
    priority: false,
  },
];

export const OPEN_SOURCE_HIGHLIGHTS = [
  'Apache Traffic Server (10 merged PRs)',
  'Chart.js (3 merged PRs)',
  'Apache Airflow (3 merged PRs)',
  'ReactPress (3 merged PRs)',
  'OpenAPI Generator (2 merged PRs)',
  'CPython (1 merged PR)',
  'Leaflet (1 merged PR)',
] as const;

export const COMPETITIVE_PROGRAMMING = {
  title: 'DSA & Competitive Programming',
  summary:
    'Ongoing algorithmic practice in C++ covering data structures, complexity analysis, and timed contests on CodeChef and Codeforces.',
  tags: ['C++', 'Data Structures & Algorithms', 'CodeChef', 'Codeforces'],
  url: 'https://github.com/devashish10079',
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend & Web',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML & CSS'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT & RBAC', 'GitHub REST/GraphQL'],
  },
  {
    id: 'ai',
    title: 'Applied AI & Retrieval',
    skills: ['Python', 'RAG Pipelines', 'OCR (Tesseract / PyMuPDF)', 'BM25 & Hybrid Search', 'Gemini API'],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'Mongoose', 'Supabase'],
  },
  {
    id: 'testing',
    title: 'Testing & CI/CD',
    skills: ['GitHub Actions', 'Vitest', 'Playwright', 'Git & GitHub', 'Vercel'],
  },
  {
    id: 'foundations',
    title: 'Languages & Foundations',
    skills: ['C++', 'Python', 'Data Structures & Algorithms', 'OOP'],
  },
];

export const PORTFOLIO_AI_FACTS = [
  `Name: ${PROFILE.name} (${PROFILE.domain}).`,
  `Role: ${PROFILE.role}.`,
  `Education: ${PROFILE.education.degree} at ${PROFILE.education.institution}. Expected graduation: ${PROFILE.education.expectedGraduation}. CGPA: ${PROFILE.education.cgpa}.`,
  `Certification: ${PROFILE.certification.title} (${PROFILE.certification.issuer}).`,
  `Open Source: ${OPEN_SOURCE_SUMMARY.mergedPRs} merged pull requests across ${OPEN_SOURCE_SUMMARY.externalProjects} external open-source projects, including Apache Traffic Server (10 PRs, e.g., #14422, #14362, #14321), CPython (#164352), Chart.js (#12638, #12637, #12622), Leaflet (#10710), OpenAPI Generator (#25947, #25983), ReactPress (#17, #15, #18), and Apache Airflow (#78790, #78704, #78290).`,
  `Featured Projects: ${PROJECTS.map((p) => `${p.title}: ${p.summary} Stack: ${p.stack.join(', ')}. Links: ${p.links.map((l) => l.url).join(', ')}.`).join(' ')}`,
  `Competitive Programming: ${COMPETITIVE_PROGRAMMING.summary}`,
  `Skills: ${SKILL_GROUPS.map((g) => `${g.title}: ${g.skills.join(', ')}`).join('; ')}.`,
  `Interests & Availability: ${PROFILE.availability}.`,
  `Contact: Email ${PROFILE.email}, GitHub ${PROFILE.githubUrl}, LinkedIn ${PROFILE.linkedinUrl}.`,
  'Note: Only answer from these verified public portfolio facts. Do not invent metrics, revenue, user counts, or credentials.',
].join(' ');

export function buildLocalPortfolioAnswer(question: string, lastProjectId?: string | null): {
  answer: string;
  sourceHref: string;
  sourceLabel: string;
  projectId: string | null;
} {
  const t = question.toLowerCase();

  const matchedProject = PROJECTS.find((p) => {
    if (p.id === 'pulse') return /pulse|repository intelligence|repo health|open-source-wheat/.test(t);
    if (p.id === 'scansift') return /scansift|ocr|pdf|retrieval|bm25|rag|citation/.test(t);
    return /expense|tracker|rbac|admin dashboard|assignment-4/.test(t);
  });

  const isFollowUp = /^(and |what about |how |which |tell me more|its |that |stack|link)/.test(t) && !!lastProjectId;
  const activeProject =
    matchedProject ?? (isFollowUp ? PROJECTS.find((p) => p.id === lastProjectId) ?? null : null);

  if (/truckmate|truck mate/.test(t)) {
    return {
      answer:
        'TruckMate is no longer featured on this portfolio. My current featured projects are Pulse (repository intelligence), ScanSift (source-backed document retrieval), and Expense Tracker (full-stack RBAC application).',
      sourceHref: '#projects',
      sourceLabel: 'View featured projects',
      projectId: null,
    };
  }

  if (/impact|revenue|users|salary|pricing|metrics/.test(t)) {
    return {
      answer:
        'This portfolio publishes verified project features, technical details, and benchmark methodology (such as ScanSift’s synthetic demo evaluation), without inventing commercial user or revenue metrics.',
      sourceHref: '#projects',
      sourceLabel: 'View case studies',
      projectId: null,
    };
  }

  if (/open source|oss|merged|pull request|\bpr\b|prs|apache|traffic server|cpython|chart\.js|leaflet|openapi|reactpress|airflow/.test(t)) {
    return {
      answer: `I have ${OPEN_SOURCE_SUMMARY.mergedPRs} merged pull requests across ${OPEN_SOURCE_SUMMARY.externalProjects} external open-source projects, spanning code fixes, CI workflows, tests, and documentation. Key projects include CPython (#164352), Apache Traffic Server (#14422, #14362, #14321), Chart.js (#12638, #12637), Leaflet (#10710), OpenAPI Generator (#25947), ReactPress (#17, #15), and Apache Airflow (#78790, #78704).`,
      sourceHref: '#open-source',
      sourceLabel: 'Explore Open Source',
      projectId: null,
    };
  }

  if (activeProject) {
    const linksText = activeProject.links.map((l) => `${l.label}: ${l.url}`).join(' · ');
    return {
      answer: `${activeProject.title} — ${activeProject.summary} Stack: ${activeProject.stack.join(', ')}. ${linksText}`,
      sourceHref: '#projects',
      sourceLabel: `Read ${activeProject.shortTitle} case study`,
      projectId: activeProject.id,
    };
  }

  if (/cgpa|grade|gpa|graduat|2029|mirai|education|college|university|degree|study|about/.test(t)) {
    return {
      answer: `I’m ${PROFILE.name}, pursuing a ${PROFILE.education.degree} at ${PROFILE.education.institution} (expected graduation ${PROFILE.education.expectedGraduation}, CGPA ${PROFILE.education.cgpa}). I also hold the ${PROFILE.certification.title} certification (${PROFILE.certification.issuer}).`,
      sourceHref: '#about',
      sourceLabel: 'View About & Education',
      projectId: null,
    };
  }

  if (/intern|hire|opportunit|collaborat|available|role/.test(t)) {
    return {
      answer: `${PROFILE.availability}. I focus on full-stack web engineering (React, Next.js, TypeScript, Node.js), applied AI/retrieval systems (Python, RAG, OCR), and open-source software.`,
      sourceHref: '#contact',
      sourceLabel: 'Get in touch',
      projectId: null,
    };
  }

  if (/skill|stack|tech|language|framework|test|ci/.test(t)) {
    return {
      answer:
        'Core skills: React, Next.js, TypeScript, Node.js, Express, REST APIs, Python, RAG, OCR & hybrid retrieval, MongoDB, PostgreSQL, GitHub Actions, Vitest, and Playwright.',
      sourceHref: '#skills',
      sourceLabel: 'View Skills',
      projectId: null,
    };
  }

  if (/project|work|build|portfolio/.test(t)) {
    return {
      answer:
        'My three featured projects are: 1) Pulse — Open-Source Repository Intelligence (live on Vercel), 2) ScanSift — Source-Backed Document Retrieval (local OCR + hybrid BM25/trigram search), and 3) Expense Tracker — Full-Stack RBAC Application (React, Node.js, Express, MongoDB).',
      sourceHref: '#projects',
      sourceLabel: 'Explore Projects',
      projectId: null,
    };
  }

  if (/competitive|dsa|codechef|codeforces|algorithm/.test(t)) {
    return {
      answer: COMPETITIVE_PROGRAMMING.summary,
      sourceHref: '#competitive-programming',
      sourceLabel: 'View CP section',
      projectId: null,
    };
  }

  if (/contact|email|mail|github|linkedin|reach/.test(t)) {
    return {
      answer: `You can reach me at ${PROFILE.email}, on GitHub (${PROFILE.githubUrl}), or on LinkedIn (${PROFILE.linkedinUrl}).`,
      sourceHref: '#contact',
      sourceLabel: 'Go to Contact',
      projectId: null,
    };
  }

  return {
    answer:
      'I answer from verified information in this portfolio. Try asking about Pulse, ScanSift, Expense Tracker, my 27 merged open-source PRs, technical skills, education, internship interests, or contact details.',
    sourceHref: '#open-source',
    sourceLabel: 'Explore portfolio',
    projectId: null,
  };
}
