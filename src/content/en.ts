import type { ProjectId } from './projects';


export type Dictionary = {
  meta: { title: string };
  a11y: Record<'skip' | 'mainNav' | 'language' | 'themeToDark' | 'themeToLight' | 'newTab', string>;
  nav: Record<'projects' | 'experience' | 'about' | 'contact' | 'menu' | 'close', string>;
  intro: Record<'greeting' | 'role' | 'title' | 'text' | 'seeProjects' | 'write' | 'hiring' | 'seeExperience', string>;
  projects: {
    title: string; visit: string; play: string; stack: string;
    items: Record<ProjectId, { context: string; description: string }>;
  };
  experience: { title: string; hire: string; jobs: { company: string; role: string; period: string; points: string[] }[] };
  about: { title: string; paragraphs: string[]; stackTitle: string; stack: { area: string; tools: string }[] };
  contact: Record<'title' | 'body' | 'copy' | 'copied' | 'copyError' | 'cv' | 'top', string>;
  notFound: Record<'title' | 'body' | 'home', string>;
};

export const en: Dictionary = {
  meta: { title: 'Miguel Guarrochena — Frontend & Product Developer' },
  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main',
    language: 'Language',
    themeToDark: 'Use dark mode',
    themeToLight: 'Use light mode',
    newTab: 'opens in a new tab',
  },
  nav: { projects: 'Projects', experience: 'Experience', about: 'Profile', contact: 'Contact', menu: 'Menu', close: 'Close' },
  intro: {
    greeting: "Hi, I'm Miguel.",
    role: 'Frontend and product developer',
    title: 'I build digital products that solve real problems',
    text: 'I work with you from the idea to the published product, with clean code, product thinking and attention to detail.',
    seeProjects: 'See projects',
    write: 'Tell me about yours',
    hiring: 'Hiring for your team?',
    seeExperience: 'See my experience',
  },
  projects: {
    title: 'Projects',
    visit: 'Visit the site',
    play: 'Watch demo',
    stack: 'Built with',
    items: {
      cicalino: { context: 'Personal project', description: "Order notifier for food businesses. Customers scan a QR code and get an alert on their phone when the order is ready, with no buzzers and nothing to install." },
      kumo: { context: 'Personal project', description: 'Personal finance with expenses, budgets, reminders and shopping lists. It sends WhatsApp notifications and reads receipts with AI.' },
      getko: { context: 'Personal project', description: 'Digital business card. Design yours, scan paper ones and share by QR, NFC, WhatsApp or link. It includes a public directory by category and area.' },
      mlops: { context: 'Mechanized', description: 'Platform to train, deploy and monitor AI models. It covers the full model lifecycle, from dataset to production, with automated workflows and traceability.' },
      modernize: { context: 'Mechanized', description: 'Analyzes, refactors and translates COBOL mainframe applications into modern stacks while keeping the business logic. The demo uses CardDemo, the IBM sample.' },
      vmshift: { context: 'Mechanized', description: "Moves virtual machines to containers or to the client's cloud of choice. It automates discovery, compatibility assessment and migration to AWS." },
      pickly: { context: 'Personal project', description: 'Polls, rankings, spin wheels and 1-vs-1 tournaments for group decisions. Share the link and votes come in seconds, with no sign-up. It also installs as an app.' },
      littleOwl: { context: 'Personal project', description: 'Local code analyzer for teams that build with AI. It scores architecture, complexity and types, and shows how far each change drifted without uploading your code.' },
      iseo: { context: 'Freelance', description: 'Website for an HR consultancy serving small and mid-sized businesses. It presents their services, organizational diagnostics and an online tool to manage staff.' },
      bellolandia: { context: 'Bellolandia', description: 'Website for the Bellolandia animation studio, with a catalog of its video games, series and animation.' },
      meme: { context: 'Personal project', description: 'In-browser meme generator. Upload an image, add editable text and export the result.' },
    },
  },
  experience: {
    title: 'Experience',
    hire: 'Hire me',
    jobs: [
      { company: 'Freelance', role: 'Product Engineer, frontend-focused', period: 'Nov 2025 – today', points: ['I build products end to end: scoping, architecture, development, deployment and iteration.', 'I own the frontend as well as backend services, databases, integrations and infrastructure.', 'I work with React, Next.js, TypeScript, React Native and Supabase, and use AI to move faster without giving up quality.'] },
      { company: 'Bellolandia Estudio', role: 'Tech and pipeline collaboration', period: 'Nov 2025 – Aug 2026', points: ['Built internal tools to automate repetitive animation production tasks.', 'Worked on workflows, version control and deployment to connect creative and technical teams.'] },
      { company: 'Mechanized', role: 'Mid-level Front End Developer', period: 'Dec 2022 – Nov 2025', points: ['Developed web and mobile interfaces with React, Next.js and TypeScript.', 'Improved performance with code splitting and caching, and looked after cross-browser support.', 'Introduced reusable components and version control best practices.'] },
      { company: 'Selehann', role: 'Junior Front End Developer', period: 'Apr 2022 – Dec 2022', points: ['Built and maintained responsive, accessible interfaces with React and TypeScript.', 'Supported legacy code migration, testing and internal tool development.'] },
      { company: 'Bellolandia', role: 'Project Manager', period: 'Jan 2021 – Apr 2022', points: ['Led audiovisual projects, coordinating teams and delivery dates.'] },
      { company: 'Bosonit (Spain)', role: 'Junior Front End Developer', period: 'Jan 2020 – Oct 2020', points: ['Helped implement web and mobile designs and develop interfaces.'] },
      { company: 'Bosonit (Spain)', role: 'Data Management', period: 'Aug 2019 – Jan 2020', points: ['Worked on IT processes and data management to support decision making.'] },
    ],
  },
  about: {
    title: 'How I work',
    paragraphs: [
      'I combine frontend development with product thinking. I understand the problem, propose solutions and build experiences that make sense for users and the business.',
      'I enjoy working closely with design and product, and finding the simplest path to solve something complex.',
    ],
    stackTitle: 'What I work with',
    stack: [
      { area: 'Frontend', tools: 'React, Next.js, TypeScript, JavaScript, HTML, CSS' },
      { area: 'Mobile', tools: 'React Native, Expo, PWA' },
      { area: 'Backend', tools: 'Supabase, Node.js' },
      { area: 'Websites', tools: 'Webflow, WordPress' },
      { area: 'AI', tools: 'Receipt scanning, assisted development' },
    ],
  },
  contact: {
    title: "Let's talk",
    body: "I'm available for projects and to join a team. Tell me what you need.",
    copy: 'Copy email',
    copied: 'Email copied',
    copyError: "Couldn't copy it. Select the email above instead.",
    cv: 'Download resume',
    top: 'Back to top',
  },
  notFound: { title: 'Nothing here', body: "This page doesn't exist or has moved.", home: 'Back to home' },
};
