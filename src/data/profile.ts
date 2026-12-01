// All portfolio content lives here. Edit this file to update the site —
// no component changes needed.

const GITHUB = 'https://github.com/JozConsortia'

export const profile = {
  name: 'Joseph Moleke Mokhampane',
  role: 'Software Developer',
  focus: 'Full-Stack · Cloud & DevOps',
  location: 'South Africa',
  email: 'josephmokhampane2@gmail.com',
  github: GITHUB,
  githubHandle: 'JozConsortia',
  linkedin: 'https://www.linkedin.com/in/joseph-mokhampane-712b45315/',
  cv: '/Joseph-Mokhampane-CV.pdf',
  photo: '/profile.jpeg',
  availability: 'Open to graduate & junior roles',
}

// WhatsApp chat: number in international format (27 = South Africa, no leading 0)
export const whatsapp = {
  number: '27785869599',
  display: '078 586 9599',
  greeting: 'Hi Joseph, I came across your portfolio and would like to chat.',
}

export const whatsappUrl = `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(whatsapp.greeting)}`

export type SocialIconName = 'linkedin' | 'github' | 'instagram' | 'tiktok'

export type Social = { name: string; handle: string; href: string; icon: SocialIconName }

// Shown in the hero, footer, About and Contact pages, in this order.
export const socials: Social[] = [
  { name: 'LinkedIn', handle: 'Joseph Mokhampane', href: profile.linkedin, icon: 'linkedin' },
  { name: 'GitHub', handle: 'JozConsortia', href: profile.github, icon: 'github' },
  { name: 'Instagram', handle: '@the_realmoleke', href: 'https://www.instagram.com/the_realmoleke/', icon: 'instagram' },
  { name: 'TikTok', handle: '@therealmoleke', href: 'https://www.tiktok.com/@therealmoleke', icon: 'tiktok' },
]

export const heroFacts = [
  { label: 'Full stack', value: 'React · Spring Boot · Node.js' },
  { label: 'Languages', value: 'Java · C# · TypeScript · Python' },
  { label: 'Cloud & DevOps', value: 'Docker · Kubernetes · AWS · Azure' },
  { label: 'Based in', value: 'South Africa' },
]

export type ServiceIcon = 'code' | 'cloud' | 'sparkles'

export const services: { icon: ServiceIcon; title: string; body: string }[] = [
  {
    icon: 'code',
    title: 'Full-stack development',
    body: 'Complete web applications: React and TypeScript front ends on Spring Boot, Node.js or FastAPI back ends, with secure JWT authentication and role-based access.',
  },
  {
    icon: 'cloud',
    title: 'Cloud & DevOps',
    body: 'Containerising applications with Docker, orchestrating them on Kubernetes and deploying to AWS, Azure and Vercel through automated CI/CD pipelines.',
  },
  {
    icon: 'sparkles',
    title: 'Data & AI integration',
    body: 'Relational database design on MySQL and PostgreSQL, and practical AI features with the Google Gemini API, from document screening to chat assistants.',
  },
]

export const about = {
  intro:
    'I’m Joseph Moleke Mokhampane. I finished my Diploma in Computer Science at Tshwane University of Technology in 2026, and I build web applications from the front end to the database.',
  paragraphs: [
    'At TUT I majored in software programming, mobile programming, database design and systems analysis. I got distinctions in Discrete Structures, Advanced Discrete Structures, Computational Mathematics and Principles of Programming.',
    'This year I built websites for two small businesses: Astute Funerals, a funeral cover provider in Pretoria, and Bulelwa’s Bakery in Evaton. I’ve also built TenderLens (e-tendering), DriveSmart (driving schools) and StudySync (help with past exam papers), mostly with React, Spring Boot, Node.js and FastAPI.',
    'Lately I’ve been working with Docker, Kubernetes, GitHub Actions, AWS and Azure, because I want to understand how software gets deployed, not only how it’s written. I’m looking for a graduate or junior role in software development, cloud or DevOps.',
  ],
  strengths: [
    'Real client experience: websites designed, built and delivered for two small businesses.',
    'Full-stack skills across Java, C#, C, Python, JavaScript and TypeScript.',
    'Secure, role-based systems built with JWT, Spring Security, bcrypt and audit logging.',
    'Hands-on with Docker, Kubernetes, CI/CD pipelines, AWS and Azure.',
    'A fast learner who is comfortable picking up new tools, languages and frameworks.',
  ],
}

export const education = [
  {
    period: '2024 – 2026',
    qualification: 'Diploma in Computer Science',
    institution: 'Tshwane University of Technology',
    detail: 'Faculty of ICT · eMalahleni Campus',
    notes: [
      'Majors: Software Programming, Mobile Device Programming, Database Design and Systems Analysis.',
      'Distinctions: Discrete Structures, Advanced Discrete Structures, Computational Mathematics, Principles of Programming.',
    ],
  },
  {
    period: '2015',
    qualification: 'National Senior Certificate',
    institution: 'Boitumelo Secondary School',
    detail: 'Grade 12 · Mathematics and Physical Sciences',
    notes: [],
  },
]

export const certifications = [
  {
    title: 'Extensive Python Fundamentals',
    issuer: 'Udemy',
    date: 'October 2025',
    detail: '43.5 hours of instruction',
  },
]

export const competencies = [
  'Problem solving',
  'Critical thinking',
  'Teamwork',
  'Communication',
  'Time management',
  'Adaptability',
  'Attention to detail',
  'Fast learner',
]

export const careerInterests = [
  'Full-Stack Development',
  'Cloud & DevOps',
  'Backend Development',
  'Software Engineering',
  'Database Design',
  'Mobile Development',
]

export type SkillIcon = 'code' | 'monitor' | 'server' | 'cloud' | 'sparkles' | 'cpu'

export const skillGroups: { icon: SkillIcon; title: string; description: string; skills: string[] }[] = [
  {
    icon: 'code',
    title: 'Languages',
    description: 'The languages I write applications and queries in.',
    skills: ['Java', 'C#', 'C', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML & CSS'],
  },
  {
    icon: 'monitor',
    title: 'Front end & mobile',
    description: 'Responsive interfaces for the web, desktop and phones.',
    skills: ['React', 'React Native (Expo)', 'Electron', 'Vite', 'Tailwind CSS', 'React Router'],
  },
  {
    icon: 'server',
    title: 'Back end & databases',
    description: 'APIs, authentication and reliable data storage.',
    skills: [
      'Spring Boot',
      'Spring Security',
      'Java EE (Servlets, JSP)',
      'JPA / Hibernate',
      'Node.js',
      'Express.js',
      'FastAPI',
      'Prisma',
      'MySQL',
      'PostgreSQL',
      'JWT auth',
    ],
  },
  {
    icon: 'cloud',
    title: 'Cloud & DevOps',
    description: 'Packaging, deploying and running applications in the cloud.',
    skills: ['Docker', 'Kubernetes', 'CI/CD (GitHub Actions)', 'AWS', 'Microsoft Azure', 'Vercel', 'Git & GitHub'],
  },
  {
    icon: 'sparkles',
    title: 'AI integration',
    description: 'Practical AI features inside real applications.',
    skills: ['Google Gemini API', 'Groq API', 'Function calling', 'OpenAI API', 'RapidOCR'],
  },
  {
    icon: 'cpu',
    title: 'Engineering foundations',
    description: 'The core concepts behind well-designed software.',
    skills: [
      'Object-oriented programming',
      'Database design',
      'Systems analysis',
      'Software development lifecycle',
      'Information security',
      'Operating systems',
    ],
  },
]

export const pipeline = [
  { title: 'Code', body: 'Version-controlled work in Git with feature branches and pull requests.' },
  { title: 'Build & test', body: 'GitHub Actions lints and builds every push automatically.' },
  { title: 'Containerise', body: 'Portable Docker images, like the one this portfolio ships in.' },
  { title: 'Orchestrate', body: 'Kubernetes deployments that scale and self-heal.' },
  { title: 'Deploy', body: 'Releases shipped to AWS, Azure or Vercel.' },
]

export const coursework = [
  'Software Engineering Fundamentals',
  'Object-Oriented Programming',
  'Advanced Object-Oriented Programming',
  'Database Principles',
  'Database Programming',
  'Internet Programming',
  'Mobile Computing',
  'Web Computing',
  'Information Security',
  'Operating Systems',
  'Computer Architecture & Organisation',
  'Discrete Structures',
]


export const stats = [
  { value: '2', label: 'Client websites delivered' },
  { value: '5', label: 'Full-stack applications built' },
  { value: '40+', label: 'Public GitHub repositories' },
  { value: '4', label: 'Distinctions at TUT' },
]

// Scrolling technology ribbon on the home page
export const techRibbon = [
  'Java',
  'C#',
  'C',
  'Python',
  'TypeScript',
  'JavaScript',
  'React',
  'React Native',
  'Spring Boot',
  'Node.js',
  'Express.js',
  'FastAPI',
  'MySQL',
  'PostgreSQL',
  'Docker',
  'Kubernetes',
  'AWS',
  'Azure',
  'GitHub Actions',
  'Gemini API',
]
