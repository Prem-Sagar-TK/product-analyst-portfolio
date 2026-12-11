// All site copy lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Prem Sagar T.K',
  shortName: 'Prem TK',
  role: 'Product Analyst',
  status: 'Looking for product analyst roles, remote or on-site',
  lede: {
    lead: 'I read the data and ship the fix.',
    strong: 'For the past year I have worked at an early-stage startup,',
    rest: 'deciding what to build, building it, and presenting it to investors.',
  },
  email: 'premsagartk@gmail.com',
  linkedin: 'https://www.linkedin.com/in/prem-sagar-t-k/',
  github: 'https://github.com/Prem-Sagar-TK',
  resume: '/resume.pdf',
};

export const snapshot = [
  ['Education', 'B.Tech in Data Science & AI, IIIT Dharwad, minor in Entrepreneurship (2027)'],
  ['Strengths', 'Analytics, market research, Python, AI products, and running teams and budgets'],
  ['Based in', 'India. Open to remote work or relocating'],
  ['Languages', 'English, Telugu, Hindi, Tamil'],
];

export const metrics = [
  ['₹5.5L', 'in sponsorship raised for two campus events'],
  ['100%', 'citation accuracy on my RAG chatbot\'s evaluation set'],
  ['30%', 'faster page loads after I traced the slowdown'],
  ['~180', 'people on the hackathon team I ran as Program Director'],
];

export const experience = {
  title: 'Full-Stack Developer & Researcher',
  org: 'Jnana Setu · edtech startup · remote',
  when: 'Jul 2025 – present',
  steps: [
    ['Define', 'Worked with the founders to turn their product ideas into requirements and specs.'],
    ['Design', 'Drew the user flows and wireframes in Figma, and built a shared React component library so every screen looked the same.'],
    ['Build', 'Built the frontend as the main React engineer, along with the JWT-secured REST features and database changes behind it.'],
    ['Measure', 'Reworked the component structure and rendering, and cut page load time by 30%.'],
  ],
};

// In `points`, wrap text in **double asterisks** to bold it. Use it sparingly.
export const caseStudies = [
  {
    kicker: 'Agentic commerce',
    title: 'Mandate Gate',
    question: 'Who decides when an AI agent is allowed to spend your money?',
    result: 'Every payment logged with a reason',
    points: [
      ['Context', 'Indian payments already support agentic checkout, and NPCI is building a registry of which agents may spend and how much. Checkout works today. Deciding whether an agent should be allowed to pay is still open.'],
      ['Decision', 'The language model picks products but never approves a payment. A plain function checks each payment against 3 rules (a per-item limit, allowed categories, and a session cap) before Razorpay is called. I also added one upsell per add-to-cart to raise order value.'],
      ['Outcome', 'A Claude buyer agent that runs on Razorpay test mode. Each allowed or blocked payment is written to an **audit log with the rule that decided it**.'],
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
      ['Problem', 'Document chatbots give confident answers even when they are wrong, and users stop trusting them.'],
      ['Decision', 'Every answer has to cite the passage it came from. If the retrieved text is a weak match, the bot says it does not know. I wrote the evaluation set first and tuned against it.'],
      ['Outcome', '**100% citation accuracy** on the evaluation set, with 20 automated tests. Works on PDF, TXT and CSV, and falls back to an offline mode without an API key.'],
    ],
    tags: ['Python', 'FastAPI', 'ChromaDB', 'React'],
    code: 'https://github.com/Prem-Sagar-TK/Rag-for-doc',
  },
  {
    kicker: 'Conversational AI',
    title: 'Conversational RAG',
    question: 'Why does the chatbot fail on the second question?',
    result: 'Token cost stays flat',
    points: [
      ['Problem', 'People ask follow-ups like "can it be carried forward?" A vector search has no idea what "it" is, so most follow-up questions retrieve the wrong text.'],
      ['Decision', 'Each follow-up is rewritten into a standalone question using the chat so far. Memory is capped with a sliding window and a running summary, so a long chat costs about the same per turn as a short one.'],
      ['Outcome', 'Follow-up answers cite the right page. A debug view shows the rewritten query behind each answer.'],
    ],
    tags: ['LangChain', 'OpenAI API', 'FastAPI', 'React'],
    demo: 'https://conversational-rag-2t9x.vercel.app/',
    code: 'https://github.com/Prem-Sagar-TK/Conversational-Rag',
  },
  {
    kicker: 'Fintech dashboard',
    title: 'Intellora',
    question: 'Could a budget app warn you before the month is over?',
    result: '92 ms average API response',
    points: [
      ['Problem', 'People track spending in several places and find out they overspent when the month ends.'],
      ['Decision', 'I planned 4 dashboards (spending, budgets, insights, subscriptions) and built budget alerts that fire during the month. CSV import and export make it easy to bring in old data.'],
      ['Outcome', 'Live, with 15+ authenticated endpoints that **average 92 ms**, rotating login tokens, dark mode and CI.'],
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
      ['Problem', 'When a client retries after a timeout, a simple payment API can charge the customer twice.'],
      ['Decision', 'Duplicates are blocked by a unique constraint in PostgreSQL inside a transaction, so the rule holds across every server. A retry with a different payload is rejected; a true retry gets the original response back.'],
      ['Outcome', '100 identical requests sent at once produce **exactly 1 charge**. Checked with p50/p95/p99 load tests and 39 automated tests.'],
    ],
    tags: ['PostgreSQL', 'SQL', 'TypeScript', 'Docker'],
    code: 'https://github.com/Prem-Sagar-TK/Payment-Gateway',
  },
];

export const moreWork = [
  { metric: '99.1% accuracy', title: 'Handwritten digit recogniser', text: 'Draw a digit and it guesses which one. A PyTorch CNN behind a React page.', href: 'https://identifying-handwritten-digits.vercel.app', cta: 'Live demo' },
  { metric: '50+ nodes', title: 'Link-state routing simulator', text: 'OSPF-style routing with Dijkstra. Shows how routes settle after a link fails.', href: 'https://github.com/Prem-Sagar-TK/Mini-OSPF-Routing-Protocol', cta: 'Code' },
  { metric: 'Firebase', title: 'Finance manager', text: 'A budget tracker with per-category alerts and charts. Works offline.', href: 'https://github.com/Prem-Sagar-TK/Finance-Manager', cta: 'Code' },
];

export const principles = [
  ['Start from a real failure', 'Each project here began with something going wrong: duplicate charges, answers with no source, agents spending without limits.'],
  ['Pick the number early', 'Citation accuracy, duplicate charges, p95 latency. I decide how to measure a feature before I build it.'],
  ['Fix it myself', 'I can write the SQL, draw the flow and ship the change, so a finding does not sit in a backlog.'],
];

export const toolkit = [
  ['Product', ['Specs', 'User flows', 'Wireframes', 'Prioritisation', 'Metrics', 'Stakeholder reviews']],
  ['Data', ['SQL', 'PostgreSQL', 'MySQL', 'Python', 'pandas', 'NumPy', 'Statistics', 'Dashboards', 'Evals', 'p50/p95/p99']],
  ['AI', ['LLMs', 'RAG', 'Claude API', 'OpenAI API', 'Tool calling', 'Embeddings', 'PyTorch']],
  ['Engineering', ['React', 'TypeScript', 'Node.js', 'FastAPI', 'Docker', 'Git', 'CI/CD']],
  ['Operations', ['Budgeting', 'Sponsorship', 'Partner management', 'Recruiting', 'Marketing', 'Social media', 'Content']],
  ['Design', ['Figma', 'Wireframes', 'Prototypes', 'Design systems']],
];

export const leadershipStats = [
  ['₹23L', 'budget managed across 13 clubs'],
  ['₹5.5L', 'raised in sponsorship for two events'],
  ['7', 'partner companies managed for Hack2Future'],
  ['200+', 'interviews run to build the teams'],
];

export const beyond = [
  { when: 'Cultural Secretary, IIIT Dharwad', title: 'Ran 13 clubs on a ₹23 lakh budget', text: 'Planned their events, handled the paperwork and approved the spending. I recruited the teams through 200+ interviews and tracked how each club grew.' },
  { when: 'Program Director, Hack2Future 2.0', title: 'Raised ₹3.5 lakh and managed 7 partner companies', text: 'I was the main contact for sponsors and partners, from the pitch to delivering what we promised them.' },
  { when: 'Head, Avinya Technocultural Fest', title: 'Raised ₹2 lakh in sponsorship', text: 'Led the fest with a team of about 180 people (90 core) and handled the sponsor relationship from start to finish.' },
  { when: 'Public Relations Head, IIIT Dharwad', title: 'Marketing, social media and content', text: 'Selected as PR Head. I ran the institute\'s social media and content, and the marketing for both events.' },
  { when: 'President, Iridescence', title: 'Led the largest club at IIIT Dharwad', text: 'Iridescence is the college media club. As president I led the visual design for event branding, posters and social media.' },
  { when: 'Workshops and societies', title: 'Vice President, DSAI Society', text: 'Taught technical workshops to 150+ students. Also played for IIIT Dharwad at the Inter-IIIT basketball games.' },
];

export const navLinks = [
  ['experience', 'Experience'],
  ['work', 'Projects'],
  ['approach', 'Approach'],
  ['toolkit', 'Toolkit'],
  ['leadership', 'Leadership'],
];
