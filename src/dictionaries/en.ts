export const en = {
  nav: {
    about: "About",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
    menu: "Menu",
    copied: "Copied!",
  },
  hero: {
    name: "Miguel Guarrochena",
    role: "Frontend & Product Developer",
    label: "Available for projects",
    tagline:
      "I design and build digital products that solve real problems — with clean code, product thinking, and attention to detail.",
  },
  about: {
    title: "About me",
    label: "01 — Profile",
    sideLabel: "Frontend · Product · Detail",
    description: `I combine frontend development with product thinking. I don't just implement screens — I understand the problem, propose solutions, and build experiences that make sense for users and the business.

I work with React, Next.js, and TypeScript, but my focus goes beyond the stack — I prioritize clarity, performance, and decisions that scale. I enjoy collaborating closely with design and product, translating ideas into polished interfaces, and finding the simplest path to solve something complex.`,
  },
  skills: {
    title: "Skills",
    label: "02 — Capabilities",
    technical: "Technical stack",
    soft: "How I work",
    softSkills: [
      {
        name: "Product thinking",
        description:
          "I understand the problem before writing code. I prioritize impact, not just deliverables.",
      },
      {
        name: "Problem solving",
        description:
          "I break down complexity, evaluate alternatives, and choose the simplest solution that works.",
      },
      {
        name: "Collaboration",
        description:
          "Smooth work with design, backend, and stakeholders to align vision and execution.",
      },
      {
        name: "Self-direction",
        description:
          "I research, learn, and move forward without needing step-by-step instructions.",
      },
      {
        name: "Design sensibility",
        description:
          "I care about typography, spacing, and micro-interactions — details matter.",
      },
      {
        name: "Time management",
        description:
          "I organize tasks by impact and deliver results within agreed timelines.",
      },
    ],
  },
  experience: {
    title: "Experience",
    label: "03 — Journey",
    present: "Present",
    freelance: {
      company: "Freelance",
      role: "Product Engineer · Frontend-focused",
      period: "November 2025 - Present",
      description:
        "Build and ship digital products end to end, from technical scoping and architecture to implementation, deployment, and ongoing iteration. Focus on frontend engineering while taking ownership of the full product lifecycle, including backend services, databases, integrations, and infrastructure. Work independently on technical decisions, selecting the right architecture and tools for each product. Build modern web and mobile applications using React, Next.js, TypeScript, React Native, and Supabase, with a strong focus on performance, usability, maintainability, and developer experience. Use AI-assisted development tools to accelerate the path from idea to production while maintaining engineering quality and control over technical decisions. Recent products built end to end include Kumo, a personal finance app with AI-powered receipt scanning and shared accounts; Cicalino, a QR-based order notification system for small venues; and Pickly, a group decision-making application.",
    },
    bellolandiaNew: {
      company: "Bellolandia Estudio",
      role: "Tech & Pipeline Collaboration",
      period: "November 2025 - August 2026",
      description:
        "Collaborated with animation production teams to improve internal tools and streamline digital production workflows. Built and integrated tools to automate repetitive processes, reduce manual work, and improve the efficiency of production pipelines. Worked across software workflows, version control, deployment, and technical tooling to support smooth collaboration between creative and technical teams. Contributed to the development and optimization of internal solutions tailored to the studio's production needs.",
    },
    mechanized: {
      company: "Mechanized",
      role: "Mid-level Front End Developer",
      period: "December 2022 - November 2025",
      description:
        "Developed and maintained responsive, high-performance web and mobile interfaces using React, Next.js, TypeScript, and modern CSS frameworks. Collaborated with cross-functional teams to deliver scalable features, optimize performance through code splitting and caching, and develop cross-browser compatibility. Contributed to improving development workflows by implementing reusable components, version control best practices, and agile methodologies.",
    },
    solehann: {
      company: "Selehann",
      role: "Junior Front End Developer",
      period: "April 2022 - December 2022",
      description:
        "Worked on building and maintaining user interfaces with React and TypeScript, focusing on responsive and accessible design. Support the migration of legacy code to modern frameworks, collaborating in testing and bug fixing and contributing to the development of internal tools to streamline workflows. Gained hands-on experience with agile methodologies and project management tools such as Jira and GitHub Projects.",
    },
    bellolandia: {
      company: "Bellolandia",
      role: "Project Manager",
      period: "January 2021 - April 2022",
      description:
        "Led audiovisual project management, coordinating teams and ensuring timely delivery of creative productions.",
    },
    bosonit1: {
      company: "Bosonit",
      role: "Junior Front End Developer",
      period: "January 2020 - October 2020",
      description:
        "Assisted in web and mobile design implementation, contributing to UI development and software workflow management.",
    },
    bosonit2: {
      company: "Bosonit",
      role: "Data Management",
      period: "August 2019 - January 2020",
      description:
        "Worked on IT processes and data management, supporting data-driven decision making.",
    },
  },
  projects: {
    title: "Projects",
    label: "04 — Selected work",
    viewDemo: "Watch demo",
    viewSite: "Visit site",
    prev: "Previous project",
    next: "Next project",
    items: [
      {
        id: "mlops",
        type: "video",
        context: "Mechanized",
        name: "MLOps Platform",
        description:
          "End-to-end MLOps platform to train, deploy, and monitor AI models. Lets teams manage the full model lifecycle —dataset, training, evaluation, and production rollout— with automated workflows and traceability.",
        stack: ["React", "TypeScript", "Next.js"],
        youtubeId: "35cZI82f6WA",
        startSeconds: 825,
        url: "",
      },
      {
        id: "modernize",
        type: "video",
        context: "Mechanized",
        name: "Modernize CardDemo",
        description:
          "Legacy code modernization tool. Analyzes, refactors, and translates mainframe/COBOL applications (using IBM CardDemo as a reference) into modern stacks while preserving the original business logic.",
        stack: ["Next.js", "React", "TypeScript"],
        youtubeId: "Y9_RQciGVn4",
        startSeconds: 240,
        url: "",
      },
      {
        id: "vmshift",
        type: "video",
        context: "Mechanized",
        name: "VMShift",
        description:
          "Solution to move virtual machines to the containerization or cloud platform of the client's choice. Automates workload discovery, compatibility assessment, and migration to AWS.",
        stack: ["Next.js", "React", "TypeScript"],
        youtubeId: "vOvt-jMorQw",
        startSeconds: 200,
        url: "",
      },
      {
        id: "getko",
        type: "web",
        context: "Personal project",
        name: "Getko",
        description:
          "Digital business card. Design your card with templates, colors, and typography, scan paper cards to digitize them, and share via QR, NFC, WhatsApp, or link. Includes instant card exchange between users and a public directory by category and area.",
        stack: ["Next.js", "Expo", "TypeScript", "Supabase"],
        youtubeId: "",
        startSeconds: 0,
        url: "https://www.wegetko.com/",
        image: "/projects/getko.webp",
      },
      {
        id: "little-owl",
        type: "web",
        context: "Personal project",
        name: "Little Owl Code",
        description:
          "Local, deterministic codebase analyzer for AI-assisted development. Scores architecture, maintainability, complexity, and type safety — and shows how a change drifted from the baseline, without uploading your code.",
        stack: ["TypeScript", "Node.js", "CLI"],
        youtubeId: "",
        startSeconds: 0,
        url: "https://littleowlcode.com/",
        image: "/projects/little-owl.webp",
      },
      {
        id: "pickly",
        type: "web",
        context: "Personal project",
        name: "Pickly",
        description:
          "Platform to create and share polls, rankings, ratings, spin wheels, and 1-vs-1 tournaments. No sign-up required: share the link and votes come in seconds. Available as an installable PWA.",
        stack: ["Next.js", "React", "TypeScript", "PWA"],
        youtubeId: "",
        startSeconds: 0,
        url: "https://www.letspickly.com/",
        image: "/projects/pickly.webp",
      },
      {
        id: "cicalino",
        type: "web",
        context: "Personal project",
        name: "Cicalino",
        description:
          "QR-based order-ready notifier for food businesses. The counter creates the order, the customer scans a QR code and gets a notification on their phone when it's ready — no buzzers, no app to install.",
        stack: ["Next.js", "React", "TypeScript"],
        youtubeId: "",
        startSeconds: 0,
        url: "https://www.cicalino.net/",
        image: "/projects/cicalino.webp",
      },
      {
        id: "iseo",
        type: "web",
        context: "Freelance",
        name: "ISEO RH",
        description:
          "Marketing site for an HR consultancy aimed at SMBs. Communicates services, organizational diagnostics, and an online tool with HR features that helps companies manage their staff.",
        stack: ["Next.js", "React", "TypeScript"],
        youtubeId: "",
        startSeconds: 0,
        url: "https://www.iseo-rh.com/",
        image: "/projects/iseo.webp",
      },
      {
        id: "meme",
        type: "web",
        context: "Personal project",
        name: "Meme Maker",
        description:
          "In-browser meme generator. Upload an image, add editable text, and export the result. Built as an experiment with client-side image manipulation.",
        stack: ["React", "Next.js", "TypeScript"],
        youtubeId: "",
        startSeconds: 0,
        url: "https://meme-maker-mg.vercel.app/",
        image: "/projects/meme.webp",
      },
      {
        id: "bellolandia",
        type: "web",
        context: "Bellolandia",
        name: "Bellolandia",
        description:
          "Website for the Bellolandia animation studio. Showcase of the studio's work (video games, series, animation) with a project catalog. Built with Webflow.",
        stack: ["Webflow"],
        youtubeId: "",
        startSeconds: 0,
        url: "https://bellolandia.com/",
        image: "/projects/bellolandia.webp",
      },
      {
        id: "kumo",
        type: "web",
        context: "Personal project",
        name: "Kumo",
        description:
          "Personal finance app with expense tracking, budgets, reminders, and shopping lists. WhatsApp notifications and AI-powered receipt scanning (OCR).",
        stack: ["Next.js", "TypeScript", "Supabase"],
        youtubeId: "",
        startSeconds: 0,
        url: "https://www.kumo-app.com/",
        image: "/projects/kumo.webp",
      },
    ],
  },
  contact: {
    title: "Contact",
    email: "Email",
    phone: "Phone",
    linkedin: "LinkedIn",
    github: "GitHub",
    copyEmail: "Copy email to clipboard",
    emailCopied: "Copied!",
    notificationMessage:
      "Email copied to clipboard. Feel free to reach out to me!",
  },
  cv: {
    title: "Download Resume",
    download: "Download CV",
  },
  settings: {
    language: "Language",
  },
  footer: {
    rights: "© {year} Miguel Guarrochena",
    tagline: "Building products with intention.",
  },
  doodles: {
    clickPhoto: "click me!",
    current: "my experience",
    pickOne: "check these",
  },
};
