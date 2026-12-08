/**
 * DATA.JS — Single source of truth for "[Sharvari Watkar] — The Series".
 * Edit ONLY this file to customize personal copy, links, stats, projects,
 * skills, certifications, awards, journey seasons, and viewer profiles.
 */
window.PORTFOLIO_DATA = {
  // [EDIT] Core personal & branding info
  profile: {
    fullName: 'Sharvari Watkar',
    firstName: 'Sharvari',
    accentPrefixLength: 2,
    brandLetter: 'S',
    brandLabel: 'SERIES',
    seriesSubtitle: 'THE SERIES',
    pageTitle: 'Sharvari Watkar — The Series',
    tagline: 'FULL-STACK DEVELOPER • AI / ML • JAVA',
    portrait: 'assets/me.png',
    resumePdf: 'assets/resume.pdf',
    email: 'hello@sharvari-placeholder.dev',
    github: 'https://github.com/your-github-handle',
    linkedin: 'https://linkedin.com/in/your-linkedin-handle',
    metaBadge: 'AI·ML',
    metaItems: ['2023 – Present', 'B.Tech AI & ML', '3 Originals', '16 Certifications'],
    heroDescription: 'A B.Tech Artificial Intelligence & Machine Learning student and full-stack developer building AI platforms, payment gateways, and multi-tenant SaaS.',
    heroChips: [
      { primary: 'CGPA 9.10', secondary: 'B.TECH AI & ML' },
      { primary: 'Tech Fellow', secondary: 'ALGOUNIVERSITY' }
    ]
  },

  sectionLabels: {
    home: 'Home', resume: 'Resume', moments: 'Moments', skills: 'Skills',
    originals: 'Originals', about: 'About', journey: 'Journey', 'top-picks': 'Top Picks', contact: 'Contact'
  },

  // [EDIT] Screen 2 profiles & section/nav ordering
  viewerProfiles: [
    { id: 'main', name: 'Sharvari', sub: 'The full series, in order', badge: 'MAIN', tileClass: 'profile-tile--main', avatarBg: 'linear-gradient(145deg,#69050b,#e50914 60%)', usePhoto: true, glyph: 'S', sectionOrder: ['resume', 'moments', 'skills', 'originals', 'about', 'journey', 'top-picks'], navOrder: ['home', 'resume', 'moments', 'skills', 'originals', 'about', 'journey', 'top-picks', 'contact'] },
    { id: 'recruiter', name: 'Recruiter', sub: 'Resume, achievements & skills first', tileClass: 'profile-tile--recruiter', avatarBg: 'linear-gradient(145deg,#0b2a5b,#0e7490 65%)', glyph: 'R', sectionOrder: ['resume', 'moments', 'skills', 'originals', 'about', 'journey', 'top-picks'], navOrder: ['home', 'resume', 'moments', 'skills', 'originals', 'about', 'journey', 'top-picks'] },
    { id: 'developer', name: 'Developer', sub: 'Projects, stack & GitHub first', tileClass: 'profile-tile--developer', avatarBg: 'linear-gradient(145deg,#073b26,#10b981 65%)', glyph: '</>', sectionOrder: ['originals', 'skills', 'resume', 'moments', 'about', 'journey', 'top-picks'], navOrder: ['home', 'originals', 'skills', 'resume', 'moments', 'about', 'journey', 'top-picks'] },
    { id: 'creative', name: 'Creative', sub: 'The story arc & highlights first', tileClass: 'profile-tile--creative', avatarBg: 'linear-gradient(145deg,#6c2d06,#f59e0b 65%)', glyph: '✦', sectionOrder: ['journey', 'top-picks', 'originals', 'moments', 'about', 'skills', 'resume'], navOrder: ['home', 'journey', 'top-picks', 'originals', 'moments', 'about', 'skills', 'resume'] }
  ],

  // [EDIT] Hero "Continue Exploring" Carousel (7 cards)
  continueExploring: [
    { title: 'The Full Story', sub: 'Resume • Experience & academics', target: 'resume', theme: 'episode-card--purple' },
    { title: 'My Achievements', sub: '5 Moments • 16 Certifications', target: 'moments', theme: 'episode-card--red' },
    { title: 'My Skills', sub: '7 Genres • Core stack', target: 'skills', theme: 'episode-card--blue' },
    { title: 'My Projects', sub: '3 Originals • AI, FinTech & SaaS', target: 'originals', theme: 'episode-card--crimson' },
    { title: 'About Me', sub: 'The Pilot • Education & training', target: 'about', theme: 'episode-card--indigo' },
    { title: 'My Journey', sub: '5 Seasons • Story arc', target: 'journey', theme: 'episode-card--amber' },
    { title: 'Top Picks', sub: 'Top 3 Today • Best builds', target: 'top-picks', theme: 'episode-card--green' }
  ],

  // [EDIT] Section 5: THE FULL STORY (Resume)
  resume: {
    eyebrow: 'THE SCREENPLAY',
    title: 'THE FULL STORY',
    sidebarQuote: 'Every episode, on one page.',
    sidebarCopy: 'Academics, fellowships, full-stack productions, and verified credentials — ready to inspect or download.',
    stats: [{ value: '9.10', label: 'CGPA' }, { value: '3', label: 'ORIGINALS' }, { value: '16', label: 'CERTS' }],
    paperContacts: [
      { label: 'hello@sharvari-placeholder.dev', href: 'mailto:hello@sharvari-placeholder.dev' },
      { label: 'github.com/your-github-handle', href: 'https://github.com/your-github-handle' },
      { label: 'linkedin.com/in/your-linkedin-handle', href: 'https://linkedin.com/in/your-linkedin-handle' },
      { label: 'Pune, India (Placeholder)', href: null }
    ],
    education: [
      { title: 'Your Institute of Technology', date: '2023 – 2027', sub: 'B.Tech AI & ML • CGPA: 9.10 / 10', bullets: ['Branch Topper in AI, ML & CS.', 'Coursework: DSA, DBMS, OS, Networks, Deep Learning.'] },
      { title: 'Your Senior Secondary School', date: '2021 – 2023', sub: 'Higher Secondary (Science & Math)', bullets: ['Distinction in Physics, Chemistry, Math & CS.'] }
    ],
    experience: [
      { title: 'AlgoUniversity — Tech Fellow', date: '2025 – Present', sub: 'Software Engineering & DSA Fellowship', bullets: ['400+ problems solved across graphs & DP.', 'Built Java, Spring Boot & Docker backend services.'] },
      { title: 'Campus Engineering Lead', date: '2024 – 2025', sub: 'Full-Stack & AI Mentorship', bullets: ['Mentored peers on React, Node.js & REST APIs.', 'Led LLM & cloud workshops.'] }
    ],
    projects: [
      { title: 'PolicyGuard AI', date: '2026', sub: 'AI • NLP • LLM • Python • FastAPI', bullets: ['RAG analyzer detecting policy clause risks.', 'Cut review time 65% with cited evidence.'] },
      { title: 'PayFlow Gateway', date: '2026', sub: 'Java • Spring Boot • PostgreSQL • Redis', bullets: ['Idempotent payment engine with retries & ledger.', '1,200+ req/sec with zero double-charges.'] },
      { title: 'TenantStack SaaS', date: '2025', sub: 'React • Node.js • MongoDB • Docker', bullets: ['Multi-tenant workspace with RBAC & analytics.'] }
    ],
    skillGroups: [
      { label: 'Languages', items: 'Java (Primary), Python, JavaScript, TypeScript, SQL' },
      { label: 'Frontend', items: 'React, Next.js, HTML5, CSS3, Tailwind CSS' },
      { label: 'Backend', items: 'Spring Boot, Node.js, FastAPI, REST APIs' },
      { label: 'Data & Infra', items: 'PostgreSQL, MongoDB, Redis, Docker, AWS, Git' }
    ],
    achievementsSummary: [
      'National Fellowship Cohort (Top 2% applicants).',
      'National Hackathon Semi-Finalist (300+ teams).',
      'Branch Topper across semesters (CGPA 9.10).',
      '5-Star Java & SQL badges, 450+ DSA solved.'
    ],
    certificationsSummary: [
      'AWS Academy Cloud Foundations & Architecting',
      'NPTEL Elite+Gold: Java & Machine Learning',
      'MongoDB Developer Path & Data Modeling',
      '16 verified credentials (browse in Moments)'
    ]
  },

  // [EDIT] Section 6: TOP MOMENTS (5 Gold Awards + 16 Certifications)
  moments: {
    eyebrow: 'AWARDS SEASON',
    title: 'TOP MOMENTS',
    defaultCertUrl: 'assets/certs/',
    awards: [
      ['NATIONAL SELECTION', 'ALGOUNIVERSITY FELLOW', 'AlgoUniversity Fellowship', 'Selected among top candidates nationwide for systems design, DSA, and backend mentorship.'],
      ['SEMI-FINALIST', 'NATIONAL HACKATHON', 'National Innovation Challenge', 'Built an AI policy verification prototype in 36 hours, reaching national semi-finals.'],
      ['BRANCH TOPPER', 'ACADEMIC EXCELLENCE', 'Department of AI & ML', 'Maintained a 9.10 CGPA across core computer science and machine learning semesters.'],
      ['COMPETITIVE CODING', '450+ DSA SOLVED', 'LeetCode • Codeforces • GFG', 'Consistent problem solving across dynamic programming, graphs, and optimization.'],
      ['5-STAR BADGES', 'JAVA & SQL MASTERY', 'HackerRank Verified Tracks', 'Earned 5-star gold proficiency badges in Java, Problem Solving, and SQL querying.']
    ],
    certsHeading: 'Certified · 16 credentials',
    certFilters: ['All', 'NPTEL', 'AWS', 'MongoDB', 'Other'],
    certifications: [
      ['NPTEL', 'Programming in Java (Elite + Gold)'],
      ['NPTEL', 'Data Structures & Algorithms using Java'],
      ['NPTEL', 'Introduction to Machine Learning'],
      ['NPTEL', 'Database Management System'],
      ['AWS', 'AWS Academy Cloud Foundations'],
      ['AWS', 'AWS Academy Cloud Architecting'],
      ['AWS', 'AWS Solutions Architecture Simulation'],
      ['AWS', 'Serverless & Container Microservices'],
      ['MongoDB', 'MongoDB Node.js Developer Path'],
      ['MongoDB', 'MongoDB Aggregation Framework'],
      ['MongoDB', 'MongoDB Data Modeling & Indexing'],
      ['MongoDB', 'MongoDB Atlas Vector Search Essentials'],
      ['Other', 'Meta Front-End Developer Specialization'],
      ['Other', 'Docker & Kubernetes Fundamentals'],
      ['Other', 'Generative AI with Large Language Models'],
      ['Other', 'Postman API Fundamentals Student Expert']
    ]
  },

  // [EDIT] Section 7: MY SKILL UNIVERSE (7 Genres)
  // Skill entry: [name, monogram, color, usedIn[], projectIds[], isPrimary?]
  skills: {
    eyebrow: 'GENRES',
    title: 'MY SKILL UNIVERSE',
    hint: 'Hover or tap a skill to see where it shows up across projects and certifications.',
    genres: [
      { id: 'languages', name: 'LANGUAGES', subtitle: '4 skills · Java is the primary language', items: [
        ['Java', 'JV', '#e50914', ['PayFlow Gateway', 'NPTEL Java', '450+ DSA'], ['payflow-gateway'], true],
        ['Python', 'PY', '#2563eb', ['PolicyGuard AI', 'NPTEL ML', 'GenAI LLMs'], ['policyguard-ai']],
        ['JavaScript', 'JS', '#d97706', ['TenantStack SaaS', 'The Series UI'], ['tenantstack-saas']],
        ['SQL', 'SQ', '#0891b2', ['PayFlow Gateway', 'NPTEL DBMS', '5-Star SQL'], ['payflow-gateway']]
      ]},
      { id: 'frontend', name: 'FRONTEND', subtitle: '4 skills · Responsive interfaces & motion', items: [
        ['React', 'RE', '#0284c7', ['TenantStack SaaS', 'PolicyGuard UI', 'Meta Cert'], ['tenantstack-saas', 'policyguard-ai'], true],
        ['HTML5 & CSS3', 'UI', '#e50914', ['TenantStack SaaS', 'The Series'], ['tenantstack-saas']],
        ['TypeScript', 'TS', '#1d4ed8', ['TenantStack SaaS', 'PayFlow Portal'], ['tenantstack-saas', 'payflow-gateway']],
        ['Tailwind CSS', 'TW', '#0d9488', ['PolicyGuard AI', 'TenantStack SaaS'], ['policyguard-ai', 'tenantstack-saas']]
      ]},
      { id: 'backend', name: 'BACKEND', subtitle: '4 skills · APIs, ledgers & AI orchestration', items: [
        ['Spring Boot', 'SB', '#15803d', ['PayFlow Gateway', 'AlgoUniversity'], ['payflow-gateway'], true],
        ['Node.js', 'ND', '#059669', ['TenantStack SaaS', 'MongoDB Node'], ['tenantstack-saas']],
        ['FastAPI', 'FA', '#0f766e', ['PolicyGuard AI', 'Postman Expert'], ['policyguard-ai']],
        ['REST & Webhooks', 'AP', '#b91c1c', ['PayFlow', 'TenantStack', 'PolicyGuard'], ['payflow-gateway', 'tenantstack-saas', 'policyguard-ai']]
      ]},
      { id: 'infra', name: 'INFRA & TOOLS', subtitle: '4 skills · Containers, cloud & CI/CD', items: [
        ['Docker', 'DK', '#1d4ed8', ['TenantStack', 'PayFlow', 'Docker Cert'], ['tenantstack-saas', 'payflow-gateway'], true],
        ['AWS Cloud', 'AW', '#ea580c', ['PolicyGuard AI', 'AWS Foundations'], ['policyguard-ai']],
        ['Git & GitHub', 'GT', '#e50914', ['All 3 Originals', 'Open Source'], ['policyguard-ai', 'payflow-gateway', 'tenantstack-saas']],
        ['Linux & Nginx', 'LX', '#4f46e5', ['TenantStack SaaS', 'Reverse Proxy'], ['tenantstack-saas']]
      ]},
      { id: 'databases', name: 'DATABASES', subtitle: '3 skills · Relational, document & cache', items: [
        ['PostgreSQL', 'PG', '#1e40af', ['PayFlow Gateway', 'NPTEL DBMS'], ['payflow-gateway'], true],
        ['MongoDB', 'MG', '#16a34a', ['TenantStack SaaS', '4 MongoDB Certs'], ['tenantstack-saas']],
        ['Redis', 'RD', '#dc2626', ['PayFlow Idempotency'], ['payflow-gateway']]
      ]},
      { id: 'cs-fundamentals', name: 'CS FUNDAMENTALS', subtitle: '4 skills · Core computer science backbone', items: [
        ['DSA', 'DS', '#e50914', ['AlgoUniversity', '450+ Solved', 'NPTEL DSA'], ['payflow-gateway'], true],
        ['System Design', 'SD', '#7c3aed', ['PayFlow Gateway', 'TenantStack SaaS'], ['payflow-gateway', 'tenantstack-saas']],
        ['OS & Networks', 'OS', '#0369a1', ['B.Tech Core', 'Ledger Workers'], ['payflow-gateway']],
        ['OOP & Patterns', 'OO', '#b45309', ['PayFlow Gateway', 'TenantStack RBAC'], ['payflow-gateway', 'tenantstack-saas']]
      ]},
      { id: 'interests', name: 'INTERESTS', subtitle: '4 focus areas · AI engineering & systems', items: [
        ['Applied LLMs & RAG', 'AI', '#e50914', ['PolicyGuard AI', 'GenAI LLMs'], ['policyguard-ai'], true],
        ['FinTech & Payments', 'FT', '#d97706', ['PayFlow Gateway'], ['payflow-gateway']],
        ['Multi-Tenant SaaS', 'SA', '#2563eb', ['TenantStack SaaS'], ['tenantstack-saas']],
        ['Developer Experience', 'DX', '#059669', ['Open Source', 'API Docs'], ['tenantstack-saas']]
      ]}
    ]
  },

  // [EDIT] Section 8: ORIGINALS (3 Featured Projects)
  originals: {
    eyebrow: 'ORIGINALS · 2026',
    title: 'ORIGINALS',
    description: 'Three productions from the resume — an AI platform, a payment gateway and a multi-tenant SaaS. Open any title for the full story.',
    browseHint: 'SCROLL TO BROWSE →',
    projects: [
      {
        id: 'policyguard-ai', theme: 'poster-card--red', motif: 'shield', watermark: 'ORIGINAL', year: '2026',
        tags: 'AI • NLP • LLM', title: 'POLICYGUARD AI', meta: '2026 • AI Compliance • Python & RAG',
        shortDesc: 'Policy clause analyzer detecting compliance gaps and risky obligations.',
        longDesc: 'PolicyGuard AI ingests compliance docs, chunks clauses semantically, and scores each section against playbooks via a RAG pipeline with citations.',
        features: ['Semantic clause chunking with citations', 'Risk scoring per clause', 'Audit reports with redlines', 'FastAPI async endpoints on AWS'],
        stack: ['Python', 'NLP', 'LLM', 'FastAPI', 'REST API', 'AWS'],
        githubUrl: 'https://github.com/your-github-handle/policyguard-ai', liveUrl: 'https://policyguard-demo.example.com'
      },
      {
        id: 'payflow-gateway', theme: 'poster-card--amber', motif: 'payments', watermark: 'ORIGINAL', year: '2026',
        tags: 'JAVA • FINTECH • DISTRIBUTED', title: 'PAYFLOW GATEWAY', meta: '2026 • Payment Engine • Java & Spring Boot',
        shortDesc: 'Payment gateway with idempotent checkout APIs, retries, and ledger audits.',
        longDesc: 'PayFlow Gateway models payment guarantees using Redis idempotency keys, PostgreSQL double-entry ledgers, and exponential-backoff webhooks.',
        features: ['Idempotency blocking double charges', 'Double-entry ledger tables', 'Signed HMAC webhooks with DLQ', '1,200+ req/sec at sub-40ms p95'],
        stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'Docker'],
        githubUrl: 'https://github.com/your-github-handle/payflow-gateway', liveUrl: 'https://payflow-demo.example.com'
      },
      {
        id: 'tenantstack-saas', theme: 'poster-card--blue', motif: 'tenants', watermark: 'ORIGINAL', year: '2025',
        tags: 'REACT • NODE.JS • MULTI-TENANT', title: 'TENANTSTACK SAAS', meta: '2025 • B2B Workspace • React & Node.js',
        shortDesc: 'Multi-tenant B2B platform with workspace isolation, RBAC, and analytics.',
        longDesc: 'TenantStack SaaS runs isolated org workspaces on shared infrastructure with routing, RBAC policies, audit logs, and Docker deployment.',
        features: ['Row-level tenant isolation in MongoDB', 'Granular RBAC permissions', 'React analytics with metering', 'Dockerized health checks'],
        stack: ['React', 'Node.js', 'MongoDB', 'Docker', 'TypeScript'],
        githubUrl: 'https://github.com/your-github-handle/tenantstack-saas', liveUrl: 'https://tenantstack-demo.example.com'
      }
    ]
  },

  // [EDIT] Section 9: ABOUT ME
  about: {
    eyebrow: 'THE STORY',
    title: 'ABOUT ME',
    badgeLabel: 'STARRING',
    quote: '“A B.Tech Artificial Intelligence & Machine Learning student (CGPA 9.10) and full-stack developer building AI-powered platforms, payment systems and multi-tenant SaaS with Java, Python, React, Node.js and Docker.”',
    attribution: '— Sharvari Watkar, Creator & Lead Engineer of The Series',
    details: [
      { label: 'EDU', value: 'B.Tech AI & Machine Learning (CGPA 9.10) • Your Institute' },
      { label: 'TRAINING', value: 'Tech Fellow at AlgoUniversity • 16 Verified Credentials' },
      { label: 'PRIMARY LANGUAGE', value: 'Java (Spring Boot, DSA) with Python & JavaScript' },
      { label: 'BASED IN', value: 'India • Open to Full-Stack & AI Roles' }
    ],
    interests: ['Applied Generative AI', 'Distributed Systems', 'Clean UI Motion', 'FinTech Architecture', 'Competitive Coding']
  },

  // [EDIT] Section 10: MY JOURNEY (5 Seasons)
  // Episode entry: [ghostCode, title, year, desc, details]
  journey: {
    eyebrow: '5 SEASONS',
    title: 'MY JOURNEY',
    note: 'Every stage of the résumé, told as a season. Select one to see its episodes.',
    defaultSeasonIndex: 3,
    seasons: [
      { pillLabel: 'SEASON 01', pillSub: 'The Beginning', code: 'S01', title: 'THE BEGINNING', year: '2021 – 2023', summary: 'First lines of code, math foundations, and turning logic into working programs.', episodes: [
        ['E01', 'HELLO, WORLD', '2021', 'Early programs in C++ & Java, learning loops and recursion.', 'Built CLI utilities and explored algorithmic puzzles.'],
        ['E02', 'THE SCIENCE TRACK', '2022', 'Higher secondary science & CS with distinction.', 'Strengthened linear algebra, probability & discrete math.'],
        ['E03', 'THE ADMISSION', '2023', 'Admitted into B.Tech AI & Machine Learning.', 'Launched four years of engineering and product building.']
      ]},
      { pillLabel: 'SEASON 02', pillSub: 'Enter: AI & ML', code: 'S02', title: 'ENTER: AI & ML', year: '2023 – 2024', summary: 'University coursework, Python data pipelines, and core computer science.', episodes: [
        ['E01', 'PYTHON & DATA', '2023', 'NumPy, Pandas, and supervised machine learning models.', 'Completed NPTEL Machine Learning and classifiers.'],
        ['E02', 'CORE CS', '2024', 'Data Structures, DBMS, and OOP design in Java.', 'Top department grades and NPTEL Elite+Gold in Java.'],
        ['E03', 'FIRST 100 PROBLEMS', '2024', 'Daily problem solving across arrays, trees & graphs.', 'Earned 5-star badges in Java and SQL.']
      ]},
      { pillLabel: 'SEASON 03', pillSub: 'Learning to Build', code: 'S03', title: 'LEARNING TO BUILD', year: '2024 – 2025', summary: 'From scripts to full-stack web apps, cloud infrastructure, and hackathons.', episodes: [
        ['E01', 'FULL-STACK CRAFT', '2024', 'React frontends with Node.js and MongoDB APIs.', 'Completed MongoDB Developer Path & Meta Front-End.'],
        ['E02', 'INTO THE CLOUD', '2025', 'Docker containers and AWS Academy credentials.', 'Practiced IAM, VPC architecture & cloud deployments.'],
        ['E03', 'HACKATHON RUN', '2025', 'National Hackathon Semi-Finalist with an AI app.', 'Shipped under 36-hour deadlines to live demo.']
      ]},
      { pillLabel: 'SEASON 04', pillSub: 'Building Real Products', code: 'S04', title: 'BUILDING REAL PRODUCTS', year: '2026', summary: 'Shipping three flagship productions — an AI platform, a payment gateway, and a multi-tenant SaaS.', episodes: [
        ['F01', 'THE AI BUILDER', '2026', 'Launched PolicyGuard AI with NLP, RAG & LLM evals.', 'Automated clause risk scoring with cited evidence.'],
        ['F02', 'THE ARCHITECT', '2026', 'Built PayFlow Gateway & TenantStack SaaS for scale.', 'Spring Boot, PostgreSQL, Redis, React & Docker.'],
        ['F03', 'THE FELLOW', '2026', 'AlgoUniversity Tech Fellow holding 9.10 CGPA.', 'Deepened distributed systems & 450+ DSA solutions.']
      ]},
      { pillLabel: 'SEASON 05', pillSub: "What's Next", code: 'S05', title: "WHAT'S NEXT", year: '2026 & Beyond', summary: 'Ready for high-impact Software Engineering and AI Systems roles.', episodes: [
        ['N01', 'PRODUCTION SCALE', '2026', 'Building distributed backends and AI-native products.', 'Bringing Java, Python, React & ownership from day one.'],
        ['N02', 'GRADUATION ARC', '2027', 'Completing B.Tech AI & ML with research & OSS.', 'Bridging applied ML research with reliable systems.'],
        ['N03', 'NEW ORIGINALS', 'Future', 'Co-written with the next ambitious team — let’s build.', 'Use the contact links below to start a conversation.']
      ]}
    ]
  },

  // [EDIT] Section 11: TOP PICKS (Top 3 Ranked)
  topPicks: {
    eyebrow: 'TOP 3 TODAY',
    titleSuffix: "'S TOP PICKS",
    items: [
      { rank: 1, projectId: 'policyguard-ai', badge: '#1 IN AI & NLP', subtitle: 'RAG-powered policy compliance & clause risk engine' },
      { rank: 2, projectId: 'payflow-gateway', badge: '#2 IN FINTECH', subtitle: 'Idempotent Java & Spring Boot payment orchestration' },
      { rank: 3, projectId: 'tenantstack-saas', badge: '#3 IN SAAS', subtitle: 'Multi-tenant B2B workspace with RBAC & Docker' }
    ]
  },

  // [EDIT] Section 12: OUTRO & FOOTER
  outro: {
    eyebrow: 'THE NEXT EPISODE',
    title: 'TO BE CONTINUED...',
    role: 'FULL-STACK DEVELOPER',
    copyrightYear: '2026',
    disclaimer: 'A personal, streaming-inspired portfolio — not affiliated with any streaming service.'
  }
};
