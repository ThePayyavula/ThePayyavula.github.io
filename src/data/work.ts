// Work history, newest first. Dates are YYYY-MM. Leave `end` out for a current role.
export type Job = {
  org: string;
  role: string;
  place: string;
  start: string;
  end?: string;
  summary: string;
  notes?: string[];
  stack?: string[];
};

export const work: Job[] = [
  {
    org: 'Appteon Inc.',
    role: 'Full Stack Developer Intern',
    place: 'Reston, Virginia',
    start: '2026-10',
    summary:
      'I build Cogniq Health, clinical documentation and coding software for physicians, across iOS, Android, web and AWS.',
    notes: [
      'Designed and built the Cogniq Health iOS and Android apps, from concept to apps clinicians use',
      'Lead frontend and UX across web and mobile. Built the PWA’s custom templates and SOAP notes layout',
      'Wrote the E&M level calculation and work on the CPT and ICD-10 coding engine, including Excludes1 and Excludes2 rules',
      'Run the AWS side, S3, Lambda and the bots behind the platform, and cut AI response latency across the app',
      'Demo the product to physicians, collect their feedback and onboard them. Also designed the Appteon website',
    ],
    stack: ['iOS', 'Android', 'PWA', 'AWS S3', 'Lambda', 'CPT', 'ICD-10'],
  },
  {
    org: 'George Mason University',
    role: 'Software Engineer',
    place: 'Fairfax, Virginia',
    start: '2026-01',
    end: '2026-10',
    summary:
      'Wrote Python automation for data extraction and shipped internal tools that let department staff query and chart their own data.',
    notes: ['Optimized SQL queries and maintained the relational databases behind department reporting'],
    stack: ['Python', 'SQL'],
  },
  {
    org: 'Kery ZK LLC',
    role: 'Software Engineer Intern',
    place: 'Virginia',
    start: '2026-02',
    end: '2026-05',
    summary:
      'Built backend APIs and system architecture for a proprietary platform in TypeScript and PostgreSQL, at a startup that spans product, security and hardware.',
    stack: ['TypeScript', 'PostgreSQL'],
  },
  {
    org: 'REAN Foundation',
    role: 'AI Developer Intern',
    place: 'Remote',
    start: '2025-10',
    end: '2025-12',
    summary:
      'Built a RAG-based healthcare platform for patient guidance and information retrieval.',
    notes: [
      'Python, FastAPI, PostgreSQL and AWS Lambda behind a REST API',
      'A risk-analysis engine built as microservices with predictive workflows, deployed with Docker',
      'Agent-driven tools for health worker training and personalized care, in React, Flask and Kubernetes',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Kubernetes'],
  },
  {
    org: 'George Mason University',
    role: 'Student Instructor',
    place: 'Fairfax, Virginia',
    start: '2025-01',
    end: '2025-12',
    summary:
      'Taught CS 395, Full Stack Web Development, to a class of 20+ through lectures, live demos and a lot of debugging side by side.',
  },
  {
    org: 'Eera Technology',
    role: 'Application Development Intern',
    place: 'Chantilly, Virginia',
    start: '2025-01',
    end: '2025-05',
    summary:
      'Worked on LLM systems for organizational data: insight tools, appointment scheduling workflows and root cause analysis.',
    notes: [
      'Built and improved features in Django applications, mostly backend and API integration',
      'Researched AI use cases in healthcare and presented findings to stakeholders',
    ],
    stack: ['Python', 'Django', 'LLMs'],
  },
  {
    org: 'Northrop Grumman',
    role: 'Technical Consultant',
    place: 'Falls Church, Virginia',
    start: '2024-09',
    end: '2024-12',
    summary:
      'Built an AI chatbot for office operations and new-hire onboarding that cut manual task time by 83%.',
    notes: ['Conversational logic in Python, LangChain and SQL, with a PyQt5 desktop interface'],
    stack: ['Python', 'LangChain', 'SQL', 'PyQt5'],
  },
  {
    org: 'George Mason University',
    role: 'Learning Assistant',
    place: 'Fairfax, Virginia',
    start: '2024-01',
    end: '2024-12',
    summary: 'Helped 200+ students through Calculus II and III, mostly in help-room sessions.',
  },
  {
    org: 'Britepaths',
    role: 'Consultant',
    place: 'Fairfax, Virginia',
    start: '2024-01',
    end: '2024-05',
    summary:
      'Led a team making marketing videos for a Fairfax nonprofit: three storyboards, two finished videos, delivered on schedule.',
  },
];

export const tools = [
  'Python', 'TypeScript', 'JavaScript', 'C/C++', 'SQL',
  'React', 'FastAPI', 'Flask', 'Django', 'PostgreSQL',
  'AWS', 'Docker', 'Kubernetes', 'Pandas', 'NumPy',
  'scikit-learn', 'PyTorch', 'TensorFlow',
];

export const certifications = [
  'AWS Certified Cloud Practitioner',
  'PCEP, Certified Entry-Level Python Programmer',
  'Unmanned Aerial Systems Prototyping',
  'Claude 101',
];

export const education = [
  { school: 'George Mason University', what: 'B.S. Computer Science', years: '2022–2026' },
];
