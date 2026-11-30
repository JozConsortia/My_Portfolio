// Project content. Edit here to add, reorder or update projects.
// Screenshots live in public/images/projects/ — set `image` to show one instead of the illustrated visual.

const GITHUB = 'https://github.com/JozConsortia'

export type Accent = 'amber' | 'rose' | 'teal' | 'lime' | 'violet' | 'sky' | 'indigo' | 'cyan' | 'fuchsia' | 'emerald' | 'orange'

export type ProjectVisualKind =
  | 'chess'
  | 'shield'
  | 'store'
  | 'file'
  | 'car'
  | 'book'
  | 'layers'
  | 'users'
  | 'hospital'
  | 'map'
  | 'library'
  | 'server'
  | 'terminal'
  | 'code'

export type ProjectArea = 'client' | 'fullstack' | 'java' | 'ai' | 'frontend' | 'backend'

export type ProjectLink = { label: string; href: string; internal?: boolean }

export type CaseStudy = {
  problem: string
  solution: string
  architecture: string[]
}

export type Project = {
  slug: string
  title: string
  kind: string
  summary: string
  highlights: string[]
  tags: string[]
  links: ProjectLink[]
  visual: ProjectVisualKind
  accent: Accent
  /** Screenshot in public/projects/, shown in a browser frame */
  image?: string
  /** client = built for a real business; featured = slideshow; more = other work */
  category: 'client' | 'featured' | 'more'
  areas: ProjectArea[]
  /** Projects with a case study get their own page at /projects/<slug> */
  caseStudy?: CaseStudy
}

export const projectFilters: { id: 'all' | ProjectArea; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'client', label: 'Client work' },
  { id: 'fullstack', label: 'Full-stack' },
  { id: 'ai', label: 'AI' },
  { id: 'java', label: 'Java' },
  { id: 'frontend', label: 'Front end' },
  { id: 'backend', label: 'Back end' },
]

const source = (repo: string): ProjectLink => ({ label: 'Source code', href: `${GITHUB}/${repo}` })
const caseStudyLink = (slug: string): ProjectLink => ({ label: 'Read case study', href: `/projects/${slug}`, internal: true })

export const projects: Project[] = [
  // ---- Client work -------------------------------------------------------
  {
    slug: 'astute-funerals',
    title: 'Astute Funerals',
    kind: 'Client project · Funeral services, Pretoria',
    summary:
      'A complete website and back-office system for a funeral services and funeral cover provider. Families compare plans and apply for cover online; staff run everything from a secure admin dashboard.',
    highlights: [
      'Four-step online application with SA ID number validation that fills in date of birth and gender, and keeps answers across page refreshes',
      'Admin dashboard to review, approve and decline applications, print on a letterhead and export to Excel',
      'Role-based staff accounts with Spring Security, and a POPIA privacy notice on every form',
      'Ships as a single Spring Boot jar serving the React site and the REST API, with PostgreSQL (Supabase) in production',
    ],
    tags: ['React 19', 'TypeScript', 'Spring Boot 4', 'Java 21', 'Spring Security', 'PostgreSQL'],
    links: [caseStudyLink('astute-funerals'), source('astute-funeral')],
    visual: 'shield',
    accent: 'amber',
    image: '/images/projects/astute-funerals.webp',
    category: 'client',
    areas: ['client', 'fullstack', 'java', 'frontend', 'backend'],
    caseStudy: {
      problem:
        'A funeral services and funeral cover provider in Danville, Pretoria needed a website that grieving families and older visitors could use with ease, a way to apply for funeral cover online, and one place for staff to manage applications and enquiries.',
      solution:
        'I built a calm, simple public website with a guided online application, and a secure admin dashboard where the team reviews applications, answers messages and manages staff accounts, all served from a single Spring Boot application.',
      architecture: [
        'React 19 and TypeScript front end with React Router 7 and plain CSS design tokens, without a UI framework',
        'Spring Boot 4 (Java 21) REST API with Spring Security, Spring Data JPA/Hibernate, Spring Mail and Apache POI for Excel exports',
        'H2 file database for local development; PostgreSQL on Supabase in production, kept in its own schema so applicants’ personal data is never exposed through Supabase’s public REST API',
        'The React build is compiled into Spring Boot’s static folder, so one jar serves both the website and the API',
      ],
    },
  },
  {
    slug: 'bulelwas-bakery',
    title: 'Bulelwa’s Bakery & Confectionery',
    kind: 'Client project · Home bakery, Evaton',
    summary:
      'A seven-page responsive website for a home bakery, where customers browse products, check opening hours, find the bakery and place orders.',
    highlights: [
      'One-tap WhatsApp ordering that opens a ready-to-fill function order',
      'Click-to-call, email links and Google Maps directions to the bakery',
      'Founder letters generated as downloadable PDFs from HTML by a build script',
      'Works on older phones and tablets as well as desktops',
    ],
    tags: ['React 19', 'Vite', 'JavaScript', 'CSS', 'Vercel'],
    links: [caseStudyLink('bulelwas-bakery'), source('bulelwas_bakery')],
    visual: 'store',
    accent: 'rose',
    image: '/images/projects/bulelwas-bakery.webp',
    category: 'client',
    areas: ['client', 'frontend'],
    caseStudy: {
      problem:
        'A home bakery in Evaton needed an online presence where customers could see its products and opening hours, find the bakery, and order for functions, without a complicated online checkout.',
      solution:
        'A fast seven-page React website that hands orders straight to WhatsApp, phone or email, so orders arrive the way the business already works.',
      architecture: [
        'React 19 and Vite, with React Icons for WhatsApp, phone and email actions',
        'Hash-based page routing (for example #/products), so the site runs on any static host with no server setup',
        'All business details (phone, WhatsApp, address, social links) live in one file, so every page and the WhatsApp order message update together',
        'A Node script prints the HTML founder letters to PDF with headless Chrome',
      ],
    },
  },

  // ---- Featured projects --------------------------------------------------
  {
    slug: 'tenderlens',
    title: 'TenderLens: AI-Assisted E-Tendering',
    kind: 'Full-stack project',
    summary:
      'An electronic procurement platform modelled on a provincial treasury: administrators publish tenders, suppliers submit bids, and committees evaluate, adjudicate and award them.',
    highlights: [
      'Full tender lifecycle from draft to award, with six strictly separated roles enforced on every API endpoint',
      'Supplier documents screened by Google Gemini at registration; invalid or suspicious files are rejected',
      'Fraud and misuse detection that raises security alerts, plus a complete audit log',
      'JWT authentication, bcrypt password hashing and account lockout',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'Express.js', 'Prisma', 'MySQL', 'Gemini API'],
    links: [caseStudyLink('tenderlens'), source('E-tender')],
    visual: 'file',
    accent: 'teal',
    image: '/images/projects/tenderlens.webp',
    category: 'featured',
    areas: ['fullstack', 'ai', 'frontend', 'backend'],
    caseStudy: {
      problem:
        'Public procurement needs strict separation of duties, a full audit trail and protection against fraud: the committees that score bids must not be able to award them, and staff must never bid for tenders themselves.',
      solution:
        'A role-separated e-tendering platform that covers the whole lifecycle, from publishing a tender to awarding it, with AI screening of supplier documents and automated misuse detection along the way.',
      architecture: [
        'React 18, TypeScript and Vite front end, where each role only ever sees its own workspace',
        'Node.js, Express.js 5 and TypeScript REST API with JWT authentication, bcrypt password hashing and account lockout',
        'Prisma ORM on MySQL for tenders, bids, evaluations and the audit log',
        'Google Gemini checks each uploaded company document for type, readability and authenticity during supplier registration',
        'Every state-changing action is recorded, and attempted breaches of the role rules raise security alerts',
      ],
    },
  },
  {
    slug: 'drivesmart',
    title: 'DriveSmart: Driving School Marketplace',
    kind: 'Full-stack project',
    summary:
      'A marketplace connecting learner drivers with driving schools and instructors across South Africa, with an AI assistant that helps learners find a school by chatting.',
    highlights: [
      'Learners search, compare and book lessons; schools manage instructors, vehicles and pricing',
      'Four roles (learner, instructor, school admin, system admin) secured with JWT and BCrypt',
      'Gemini chat assistant using function calling, so it only recommends schools found by a real database search',
      'Spring Boot REST API with JPA/Hibernate on MySQL',
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Spring Boot', 'MySQL', 'Gemini API'],
    links: [caseStudyLink('drivesmart'), source('driving_school')],
    visual: 'car',
    accent: 'lime',
    image: '/images/projects/drivesmart.webp',
    category: 'featured',
    areas: ['fullstack', 'ai', 'java', 'frontend', 'backend'],
    caseStudy: {
      problem:
        'Learner drivers need an easy way to find and compare driving schools near them, and schools need one place to manage bookings, instructors, vehicles and pricing.',
      solution:
        'A marketplace with separate dashboards for learners, instructors, school owners and platform administrators, plus an AI assistant that recommends real schools straight from the database.',
      architecture: [
        'React, TypeScript and Vite front end styled with Tailwind CSS, with React Router for each role’s dashboard',
        'Spring Boot 4 (Java 21) REST API using Web MVC, Spring Security and Spring Data JPA, organised into controllers, services, repositories and DTOs',
        'MySQL through Hibernate, with demo schools, bookings and reviews seeded on first run',
        'JWT and BCrypt with role-based access for learners, instructors, school admins and system admins',
        'Gemini function calling: the assistant can only recommend schools returned by a real database search, and stays on driving-school topics',
      ],
    },
  },
  {
    slug: 'studysync',
    title: 'StudySync: AI Study Assistant',
    kind: 'Full-stack project · Web, desktop & mobile',
    summary:
      'Students upload an exam paper and get every question extracted, answered and explained, on the web, on desktop and on their phone.',
    highlights: [
      'Reads PDFs and photos with RapidOCR, then Google Gemini splits out the questions and writes step-by-step solutions',
      'Follow-up questions on any answer, daily challenges with streaks, and a searchable history',
      'One account across a React web app, an Electron desktop app and a React Native (Expo) mobile app',
      'Python FastAPI back end with MySQL, bcrypt passwords and secure password reset',
    ],
    tags: ['Python', 'FastAPI', 'React', 'React Native', 'Electron', 'MySQL', 'Gemini API'],
    links: [caseStudyLink('studysync'), source('StudySync')],
    visual: 'book',
    accent: 'violet',
    image: '/images/projects/studysync.webp',
    category: 'featured',
    areas: ['fullstack', 'ai', 'frontend', 'backend'],
    caseStudy: {
      problem:
        'Students working through past exam papers often get stuck on a question with no worked solution to learn from, and no one to ask.',
      solution:
        'Students upload a paper or type a question, and StudySync extracts every question, solves it step by step, explains it and answers follow-up questions, on the web, desktop or phone with one account.',
      architecture: [
        'Python FastAPI server that handles accounts, OCR and AI',
        'RapidOCR (PP-OCR models on ONNX Runtime) reads scanned pages and photos; PDFs that already contain text are read directly with PyMuPDF',
        'Google Gemini splits the text into questions and generates answers, steps, explanations and exam tips',
        'A React (Vite) web app, an Electron desktop app and a React Native (Expo) mobile app all share one API',
        'MySQL stores users, history, saved answers, daily challenges and password-reset codes (as keyed hashes, never the codes themselves)',
      ],
    },
  },

  // ---- More projects -------------------------------------------------------
  {
    slug: 'chess',
    title: 'Chess Game with AI Opponent',
    kind: 'Personal project · Live demo',
    summary:
      'A browser chess game built with React and TypeScript. The computer opponent searches ahead with minimax and alpha-beta pruning.',
    highlights: [
      'Minimax search with alpha-beta pruning across three difficulty levels',
      'Board evaluation from material values and piece-square tables',
      'Pawn promotion, undo, game clocks, move history and board flipping',
      'Per-player win/loss stats saved in the browser',
    ],
    tags: ['TypeScript', 'React', 'Algorithms'],
    links: [{ label: 'Play the live demo', href: '/projects/chess', internal: true }, source('My_Portfolio')],
    visual: 'chess',
    accent: 'sky',
    category: 'more',
    areas: ['frontend', 'ai'],
  },
  {
    slug: 'past-paper-system',
    title: 'Past Paper System',
    kind: 'Full-stack project',
    summary:
      'A past exam paper library where students find papers and memos, administrators upload them, and a homework assistant helps with questions.',
    highlights: [],
    tags: ['React', 'TypeScript', 'Node.js', 'MySQL'],
    links: [source('PastPaperSystem')],
    visual: 'layers',
    accent: 'indigo',
    image: '/images/projects/past-paper-system.webp',
    category: 'more',
    areas: ['fullstack', 'ai', 'frontend', 'backend'],
  },
  {
    slug: 'student-management',
    title: 'Student Management System',
    kind: 'Academic project',
    summary:
      'A Java EE web application that manages student records, marks, pass rates, averages and performance reports, secured with JEE Security.',
    highlights: [],
    tags: ['Java EE', 'Servlets', 'JSP', 'JEE Security'],
    links: [source('Student_MAnagement_System')],
    visual: 'users',
    accent: 'cyan',
    category: 'more',
    areas: ['java', 'backend'],
  },
  {
    slug: 'shtms',
    title: 'Smart Hospital Treatment Management System',
    kind: 'Academic project',
    summary:
      'A Java hospital management application for patient and treatment administration, designed from a systems analysis of healthcare workflows.',
    highlights: [],
    tags: ['Java', 'SQL', 'Systems Analysis'],
    links: [source('SHTMS')],
    visual: 'hospital',
    accent: 'emerald',
    category: 'more',
    areas: ['java', 'backend'],
  },
  {
    slug: 'field-agent-manager',
    title: 'Field Agent Manager',
    kind: 'Academic project',
    summary:
      'A Java web application for managing field agent records, with database CRUD through JPA/Hibernate and secured access.',
    highlights: [],
    tags: ['Java', 'JPA', 'Hibernate'],
    links: [source('FieldAgentManager-With-Security')],
    visual: 'map',
    accent: 'orange',
    category: 'more',
    areas: ['java', 'backend'],
  },
  {
    slug: 'book-author',
    title: 'Book & Author Management System',
    kind: 'Academic project',
    summary: 'A Java web application for managing books and authors, built as one module of a larger library system.',
    highlights: [],
    tags: ['Java', 'JavaScript', 'HTML & CSS'],
    links: [source('Book-Author-Management-System')],
    visual: 'library',
    accent: 'fuchsia',
    category: 'more',
    areas: ['java', 'backend'],
  },
  {
    slug: 'portfolio',
    title: 'This Portfolio',
    kind: 'Personal project',
    summary:
      'A multi-page React and TypeScript site with a live project demo, packaged as a Docker image and checked by a GitHub Actions CI pipeline.',
    highlights: [],
    tags: ['React', 'TypeScript', 'Docker', 'GitHub Actions'],
    links: [source('My_Portfolio')],
    visual: 'code',
    accent: 'sky',
    category: 'more',
    areas: ['frontend'],
  },
  {
    slug: 'microservices',
    title: 'Back-End API Microservices',
    kind: 'freeCodeCamp projects',
    summary: 'Timestamp, request header parser and URL shortener microservices built with Node.js and Express.js.',
    highlights: [],
    tags: ['Node.js', 'Express.js', 'REST APIs'],
    links: [source('timestamp-microservice')],
    visual: 'server',
    accent: 'teal',
    category: 'more',
    areas: ['backend'],
  },
  {
    slug: 'postgres-bash',
    title: 'PostgreSQL & Bash Projects',
    kind: 'freeCodeCamp projects',
    summary:
      'Relational databases and Bash scripts for a salon appointment scheduler, World Cup statistics, a periodic table and a universe catalogue.',
    highlights: [],
    tags: ['PostgreSQL', 'SQL', 'Bash'],
    links: [source('salon')],
    visual: 'terminal',
    accent: 'violet',
    category: 'more',
    areas: ['backend'],
  },
]

export const showcaseProjects = projects.filter((p) => p.category !== 'more')
