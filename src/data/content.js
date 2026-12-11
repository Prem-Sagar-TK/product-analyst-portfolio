// All site copy lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Prem Sagar T.K',
  shortName: 'Prem TK',
  role: 'Product Analyst',
  status: 'Open to Product Analyst roles · remote or on-site',
  lede: {
    lead: 'I read the data, and ship the fix.',
    strong: 'A year inside an early-stage startup',
    rest: 'prioritising what to build, and shipping it to investors.',
  },
  email: 'premsagartk@gmail.com',
  linkedin: 'https://www.linkedin.com/in/prem-sagar-t-k/',
  github: 'https://github.com/Prem-Sagar-TK',
  resume: '/resume.pdf',
};

export const snapshot = [
  ['Now', 'Full Stack Developer & Researcher at Jnana Setu, an early-stage edtech startup'],
  ['Education', 'B.Tech Data Science & AI, IIIT Dharwad · Minor in Entrepreneurship · 2027'],
  ['Strengths', 'Full stack development, Market research, Growth strategist, Python, Analytics, AI products'],
  ['Based in', 'India · remote, or happy to relocate'],
];

export const metrics = [
  ['200+', 'interviews to recruit teams and synthesised into product decisions'],
  ['100+', ''],
  ['30%', 'faster page loads after root-causing complaints'],
  ['~180', 'person team led as hackathon Program Director'],
];

export const experience = {
  title: 'Full-Stack Developer & Researcher',
  org: 'Jnana Setu · early-stage edtech startup · Remote',
  when: 'Jul 2025 — Present',
  steps: [
    ['Discover', 'Ran 20+ user interviews and usability sessions, synthesised into personas and a ranked list of usability issues for the founders.'],
    ['Define', 'Turned findings into requirements and specs, and prototyped user flows and wireframes in Figma before any code.'],
    ['Deliver', 'Shipped the prioritised fixes to 100+ users as the primary React engineer, managing releases and database changes.'],
    ['Measure', 'Root-caused performance complaints across UI, API and database layers and cut page load time by 30%.'],
  ],
};

// In `points`, wrap text in **double asterisks** to bold it.
export const caseStudies = [
  {
    kicker: 'Agentic commerce',
    title: 'Mandate Gate',
    question: 'Who decides when an AI agent is allowed to spend your money?',
    result: 'Every payment checked & audited',
    points: [
      ['Context', 'Agentic checkout is already live in Indian payments, and NPCI is building a registry for which agents may spend, and how much. That **authorisation layer** is the open problem, not the checkout itself.'],
      ['Decision', 'Keep the LLM out of the money decision. A deterministic gate checks every payment against **3 mandate rules** (per-item ceiling, category allow-list, session cap) before Razorpay is called. One bounded upsell per add-to-cart is the **revenue lever**.'],
      ['Outcome', 'A working Claude tool-calling buyer agent on Razorpay test mode. Every decision, allowed or blocked, lands in an **audit log with its reason**.'],
    ],
    tags: ['Claude API', 'Tool calling', 'Razorpay', 'Node.js'],
    demo: 'https://razor-eight.vercel.app/',
    code: 'https://github.com/Prem-Sagar-TK/Razor',
  },
  {
    kicker: 'AI trust',
    title: 'RAG Document Chatbot',
    question: 'An AI answer is only useful if the user can check it.',
    result: '100% citation accuracy',
    points: [
      ['Problem', "Document chatbots answer confidently even when they're wrong, so users stop trusting them."],
      ['Decision', 'Define trust as something measurable: **every answer cites its source**, and the system **abstains** when retrieved context is weak instead of guessing. Build the evaluation suite before tuning.'],
      ['Outcome', '**100% citation accuracy** on the evaluation set, 20 automated tests, and an offline fallback. Handles PDF, TXT and CSV.'],
    ],
    tags: ['Python', 'FastAPI', 'ChromaDB', 'React', 'Evals'],
    code: 'https://github.com/Prem-Sagar-TK/Rag-for-doc',
  },
  {
    kicker: 'Conversational AI',
    title: 'Conversational RAG',
    question: 'Why does the chatbot fail on the second question?',
    result: 'Flat token cost per chat',
    points: [
      ['Problem', 'Users ask follow-ups like "can it be carried forward?" To a vector search, "it" means nothing, so retrieval breaks on exactly the turns where users are most engaged.'],
      ['Decision', 'Rewrite every follow-up into a **standalone query** using the conversation so far. Cap memory with a sliding window plus a rolling summary so **cost stays flat** however long the chat runs.'],
      ['Outcome', 'Multi-turn answers stay grounded with page-level citations, and a debug dashboard shows every rewritten query.'],
    ],
    tags: ['LangChain', 'OpenAI API', 'FastAPI', 'React'],
    demo: 'https://conversational-rag-2t9x.vercel.app/',
    code: 'https://github.com/Prem-Sagar-TK/Conversational-Rag',
  },
  {
    kicker: 'Fintech dashboard',
    title: 'Intellora',
    question: 'Make personal finance actionable in a few clicks.',
    result: '92 ms avg API response',
    points: [
      ['Problem', 'People track spending in scattered places and only notice overspending after the month ends.'],
      ['Decision', 'Define the information architecture for **4 dashboards** (spending, budgets, insights, subscriptions), with **budget alerts** and CSV import/export so users act on their data, not just look at it.'],
      ['Outcome', 'Shipped with **15+ secured endpoints averaging 92 ms**, rotating-token auth, dark/light mode and CI.'],
    ],
    tags: ['React', 'Chart.js', 'Node.js', 'MongoDB'],
    demo: 'https://finsight-al.vercel.app/',
    code: 'https://github.com/Prem-Sagar-TK/Intellora',
  },
  {
    kicker: 'Payments reliability',
    title: 'Idempotent Payment Gateway',
    question: 'A flaky network should never charge a customer twice.',
    result: '1 charge from 100 retries',
    points: [
      ['Problem', "When a client retries after a timeout, naive payment APIs create duplicate charges: the fastest way to lose a customer's trust."],
      ['Decision', 'Enforce uniqueness in the **database** (PostgreSQL unique constraint + ACID transactions), not in app memory. Reject mismatched payloads and replay cached results for true retries.'],
      ['Outcome', '**Exactly 1 charge from 100 concurrent identical requests**, verified with p50/p95/p99 load tests and 39 automated tests.'],
    ],
    tags: ['PostgreSQL', 'SQL', 'TypeScript', 'Docker'],
    code: 'https://github.com/Prem-Sagar-TK/Payment-Gateway',
  },
];

export const moreWork = [
  { metric: '99.1% accuracy', title: 'Handwritten Digit Recogniser', text: 'Draw a digit, get a prediction. PyTorch CNN served to a React front end.', href: 'https://identifying-handwritten-digits.vercel.app', cta: 'Live demo' },
  { metric: '50+ nodes', title: 'Link-State Routing Simulator', text: 'OSPF-style routing with Dijkstra, visualising convergence after link failures.', href: 'https://github.com/Prem-Sagar-TK/Mini-OSPF-Routing-Protocol', cta: 'Code' },
  { metric: 'Real-time', title: 'Finance Manager', text: 'Budget tracker with category alerts, live charts and offline sync.', href: 'https://github.com/Prem-Sagar-TK/Finance-Manager', cta: 'Code' },
];

export const principles = [
  ['Users before roadmaps', 'I start by talking to people. 20+ interviews shaped what we built at Jnana Setu.'],
  ['Define the metric first', 'Citation accuracy, duplicate charges, p95 latency. I decide what "working" means before building.'],
  ['Close the loop myself', "I can write the SQL, sketch the flow and ship the fix, so insights don't wait in a backlog."],
];

export const toolkit = [
  ['Product & research', ['User interviews', 'Usability testing', 'Personas', 'User flows', 'Prioritisation', 'Specs', 'Stakeholder reviews']],
  ['Data & analysis', ['SQL', 'PostgreSQL', 'MySQL', 'Python', 'pandas', 'NumPy', 'Statistics', 'Dashboards', 'Evals', 'p50/p95/p99']],
  ['AI', ['LLMs', 'RAG', 'Claude API', 'OpenAI API', 'Tool calling', 'Embeddings', 'PyTorch']],
  ['Build', ['React', 'TypeScript', 'Node.js', 'FastAPI', 'Docker', 'Git', 'CI/CD']],
  ['Design', ['Figma', 'Wireframes', 'Prototypes', 'Design systems']],
  ['Languages', ['English', 'Telugu', 'Hindi', 'Tamil']],
];

export const beyond = [
  { when: '2025 — 26', title: 'Program Director, Hack2Future 2.0 · Chief Organiser, Avinya Fest', text: 'Led a ~180-member team (90 core) and delivered technical workshops to 150+ students.' },
  { when: '2023 — 2027', title: 'IIIT Dharwad', text: 'B.Tech, Data Science & AI · Minor in Entrepreneurship. Coursework in Probability & Statistics, Linear Algebra, Optimization, ML and DBMS.' },
  { when: 'Institute roles', title: 'Cultural Secretary & PR Head', text: 'Also President of the Iridescence Media Team and Vice President of the DSAI Society.' },
  { when: 'Sport', title: 'Inter-IIIT Basketball', text: 'Represented IIIT Dharwad at the Inter-IIIT level.' },
];

export const navLinks = [
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['approach', 'Approach'],
  ['toolkit', 'Toolkit'],
];
