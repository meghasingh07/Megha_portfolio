export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
  note?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  type: "full-time" | "contract" | "internship" | "open-source";
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  imageGradient: string;
  techStack: string[];
  features: string[];
  challenges: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  isPlaceholder?: boolean;
}

export interface Certification {
  id: string;
  name: string;
  organization: string;
  date: string;
  credentialUrl: string | null;
  badgeColor: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  date?: string;
  isPlaceholder?: boolean;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  status: "completed" | "in-progress";
  highlights?: string[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  linkedin: string;
  github: string | null;
  location: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  intro: string;
  about: string;
  careerJourney: string;
  currentRole: string;
  careerGoals: string;
  resumePath: string;
  contact: ContactInfo;
}

export const personalInfo: PersonalInfo = {
  name: "Megha Singh",
  title: "Software Developer",
  tagline: "React.js · TypeScript · Redux · Next.js",
  intro:
    "I craft responsive, scalable web experiences that turn complex requirements into intuitive interfaces — from multi-tenant SaaS dashboards to production e-commerce flows.",
  about:
    "I'm a Software Developer with 2 years of experience building production-grade web applications. I thrive at the intersection of clean UI engineering, robust state management, and cross-functional collaboration. My work spans enterprise client projects at Cognizant and a fast-paced SaaS startup at DevPeak Innovations, where I integrated 30+ third-party APIs into a unified user experience.",
  careerJourney:
    "My journey began with a BCA at Chandigarh University, where I discovered a passion for building things on the web. During my MCA, I joined DevPeak Innovations as a Software Developer, shipping SaaS features in a live production environment. I then joined Cognizant as an Analyst Trainee, completed intensive training, and was promoted to Junior System Engineer within 4 months — now contributing to enterprise client applications on live projects.",
  currentRole:
    "System Engineer at Cognizant, Pune — developing responsive, user-facing interfaces with React.js, Next.js, Vue.js, and TypeScript for enterprise clients.",
  careerGoals:
    "To grow into a senior frontend engineer who architects scalable design systems, mentors teams, and bridges the gap between product vision and pixel-perfect execution — while deepening expertise in cloud-native and AI-augmented development workflows.",
  resumePath: "/Megha_Singh_Resume.pdf",
  contact: {
    email: "meghasingh13579@gmail.com",
    phone: "+91 9006692808",
    linkedin: "https://www.linkedin.com/in/megha-singh-05b30122b/",
    github: "https://github.com/meghasingh07",
    location: "Pune, Maharashtra, India",
  },
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "JavaScript (ES6+)", level: 90 },
      { name: "TypeScript", level: 88 },
      { name: "HTML5", level: 92 },
      { name: "CSS3", level: 90 },
      { name: "SASS/SCSS", level: 85 },
    ],
  },
  {
    title: "Frameworks & Libraries",
    icon: "Layers",
    skills: [
      { name: "React.js", level: 92 },
      { name: "Next.js", level: 85 },
      { name: "Vue.js", level: 78 },
      { name: "Redux / Redux Toolkit", level: 88 },
      { name: "Redux Saga", level: 82 },
      { name: "Context API", level: 86 },
    ],
  },
  {
    title: "Backend",
    icon: "Server",
    skills: [
      { name: "REST API Integration", level: 88 },
      { name: "OAuth 2.0", level: 80 },
      { name: "Node.js", level: 55 },
    ],
  },
  {
    title: "Databases",
    icon: "Database",
    skills: [
      { name: "SQL Basics", level: 60 },
      { name: "Firebase", level: 50 },
    ],
  },
  {
    title: "Tools & Practices",
    icon: "Wrench",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Jira", level: 85 },
      { name: "Postman", level: 88 },
      { name: "VS Code", level: 92 },
      { name: "Agile / Scrum", level: 85 },
      { name: "Responsive UI", level: 92 },
    ],
  },
  {
    title: "Cloud & AI",
    icon: "Cloud",
    skills: [
      { name: "AWS", level: 72 },
      { name: "Microsoft Azure AI", level: 70 },
      { name: "Agentic AI (Claude/MCP)", level: 75 },
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: "cognizant-se",
    company: "Cognizant",
    role: "System Engineer",
    location: "Pune, Maharashtra",
    duration: "May 2025 – Present",
    type: "full-time",
    responsibilities: [
      "Develop and maintain responsive, user-facing interfaces with JavaScript, TypeScript, HTML5, and CSS3 for enterprise client applications.",
      "Build scalable front-end modules using React.js, Next.js, and Vue.js adopted across multiple project teams.",
      "Implement state management with Redux, Redux Saga, and Redux Toolkit to reduce prop-drilling and improve maintainability.",
      "Partner with QA, backend, and design teams using Git, GitHub, Jira, and Postman for sprint delivery and API testing.",
    ],
    achievements: [
      "Promoted from Analyst Trainee to Junior System Engineer within 4 months of joining.",
      "Successfully completed Cognizant training and deployed to a live client project.",
      "Contributed React/Next.js modules reused across multiple enterprise project teams.",
    ],
    technologies: ["React.js", "Next.js", "Vue.js", "TypeScript", "Redux", "Redux Saga", "Redux Toolkit"],
  },
  {
    id: "cognizant-trainee",
    company: "Cognizant",
    role: "Analyst Trainee",
    location: "Pune, Maharashtra",
    duration: "May 2025 – Aug 2025",
    type: "internship",
    responsibilities: [
      "Completed intensive full-stack-oriented training program covering modern web development practices.",
      "Built training projects demonstrating proficiency in React.js, TypeScript, and enterprise development workflows.",
      "Collaborated with trainers and peers on sprint-based assignments simulating real client delivery.",
    ],
    achievements: [
      "Graduated training program and transitioned to live project deployment.",
      "Earned rapid promotion to Junior System Engineer based on performance.",
    ],
    technologies: ["React.js", "TypeScript", "JavaScript", "HTML5", "CSS3"],
  },
  {
    id: "devpeak",
    company: "DevPeak Innovations",
    role: "Software Developer",
    location: "Chandigarh",
    duration: "Apr 2024 – May 2025",
    type: "full-time",
    responsibilities: [
      "Delivered frontend features for a multi-tenant SaaS platform integrating 30+ third-party APIs using React.js, Redux, and Redux Saga.",
      "Built and shipped highly available, fault-tolerant UI features in a production environment.",
      "Styled and maintained a modular SASS-based design system for consistent UI across the platform.",
      "Used Context API for lightweight state sharing across components where Redux was not required.",
    ],
    achievements: [
      "Shipped production SaaS features coordinating releases with backend and QA teams.",
      "Integrated 30+ third-party APIs into a unified project-tracking dashboard.",
      "Contributed to open-source Figma design assets for GitHub-hosted applications.",
    ],
    technologies: ["React.js", "Redux", "Redux Saga", "TypeScript", "SASS", "Context API"],
  },
  {
    id: "opensource",
    company: "DevPeak Innovations Open Source",
    role: "Open Source Contributor (Figma Design)",
    location: "Remote",
    duration: "May 2024 – Apr 2025",
    type: "open-source",
    responsibilities: [
      "Collaborated on Figma design contributions for open-source applications hosted on GitHub.",
      "Translated design specifications into developer-ready component specifications.",
    ],
    achievements: [
      "Contributed design assets adopted by open-source community projects.",
    ],
    technologies: ["Figma", "UI/UX Design", "GitHub"],
  },
];

export const projects: Project[] = [
  {
    id: "sharebnb",
    title: "ShareBnB Clone",
    description:
      "An Airbnb-inspired accommodation booking platform featuring property listings, search filters, and a polished booking flow — demonstrating full-stack-style UI architecture with React and TypeScript.",
    image: "/projects/sharebnb.svg",
    imageGradient: "from-rose-500 via-orange-500 to-amber-500",
    techStack: ["React.js", "TypeScript", "CSS3", "Vercel"],
    features: [
      "Property listing grid with responsive card layouts",
      "Search and filter functionality for accommodations",
      "Detailed property view with booking interface",
      "Mobile-first responsive design",
      "Deployed on Vercel with optimized performance",
    ],
    challenges: [
      "Recreating Airbnb's complex listing UI with pixel-perfect responsiveness across breakpoints.",
      "Managing component state for search filters without over-engineering the architecture.",
      "Optimizing image loading and layout shifts for a smooth browsing experience.",
    ],
    githubUrl: "https://github.com/meghasingh07", 
    liveUrl: "https://sharebnb-clone.vercel.app",
  },
  {
    id: "ecommerce",
    title: "E-commerce Application",
    description:
      "A modern e-commerce frontend with OAuth-based authentication that eliminates manual credential entry, streamlining the sign-up journey and reducing friction for new users.",
    image: "/projects/ecommerce.svg",
    imageGradient: "from-emerald-500 via-teal-500 to-cyan-500",
    techStack: ["React.js", "TypeScript", "OAuth 2.0", "REST APIs"],
    features: [
      "OAuth-based social login flow (Google/GitHub-ready)",
      "Product catalog with category filtering",
      "Shopping cart with persistent state",
      "Secure authentication without manual password entry",
      "Responsive checkout experience",
    ],
    challenges: [
      "Implementing a secure OAuth flow while maintaining seamless UX for first-time users.",
      "Handling token refresh and session persistence across page reloads.",
      "Designing cart state management that scales with feature growth.",
    ],
    githubUrl: "https://github.com/meghasingh07",
    liveUrl: "https://github.com/meghasingh07",
    isPlaceholder: false,
  },
  {
    id: "devpeak-saas",
    title: "DevPeak SaaS Platform",
    description:
      "A production multi-tenant SaaS dashboard enabling users to discover, track, and manage external projects in one unified interface — integrated with 30+ third-party APIs.",
    image: "/projects/saas.svg",
    imageGradient: "from-violet-500 via-purple-500 to-indigo-500",
    techStack: ["React.js", "Redux", "Redux Saga", "TypeScript", "SASS"],
    features: [
      "Multi-tenant project tracking dashboard",
      "30+ third-party API integrations",
      "Modular SASS design system",
      "Real-time project status updates",
      "Role-based UI components",
    ],
    challenges: [
      "Orchestrating 30+ API integrations with consistent error handling and loading states.",
      "Designing Redux Saga flows for complex async operations across the dashboard.",
      "Maintaining a scalable SASS design system as the platform grew rapidly.",
    ],
    githubUrl: "https://github.com/meghasingh07",
    liveUrl: "https://github.com/meghasingh07",
    isPlaceholder: false,
  },
  {
    id: "portfolio",
    title: "Personal Portfolio Website",
    description:
      "A modern, responsive portfolio showcasing projects, technical skills, and professional experience — built with performance, accessibility, and recruiter-first design in mind.",
    image: "/projects/portfolio.svg",
    imageGradient: "from-primary-500 via-indigo-500 to-blue-500",
    techStack: ["React.js", "TypeScript", "Tailwind CSS", "Vite", "Framer Motion"],
    features: [
      "Light/dark mode with smooth theme transitions",
      "Scroll-triggered animations and glassmorphism effects",
      "Fully responsive across mobile, tablet, and desktop",
      "SEO-optimized with semantic HTML and meta tags",
      "Modular component architecture for easy maintenance",
    ],
    challenges: [
      "Balancing visual polish with fast load times and minimal bundle size.",
      "Creating a design system that feels premium without being overwhelming.",
      "Implementing accessible animations that respect reduced-motion preferences.",
    ],
    githubUrl: "https://github.com/meghasingh07", 
    liveUrl: "https://github.com/meghasingh07",
    isPlaceholder: false,
  },
];

export const certifications: Certification[] = [
  {
    id: "claude-architect",
    name: "Claude Certified Architect – Foundations",
    organization: "Anthropic",
    date: "Jul 2026",
    credentialUrl: "https://www.credly.com/badges/4fd0ba47-56b5-44d9-b18e-b27834837cfb/linked_in_profile",
    badgeColor: "from-orange-500 to-amber-600"
  },
  {
    id: "aws-cloud-practitioner",
    name: "AWS Certified Cloud Practitioner",
    organization: "Amazon Web Services",
    date: "Feb 2026",
    credentialUrl: "https://www.credly.com/badges/ad299d04-988a-4893-b264-00e650a36b7c/linked_in_profile",
    badgeColor: "from-yellow-500 to-orange-600",
  },
  {
    id: "azure-ai",
    name: "Microsoft Certified: Azure AI Fundamentals",
    organization: "Microsoft",
    date: "Jun 2026",
    credentialUrl: "https://learn.microsoft.com/en-us/users/meghasingh-3269/credentials/2de3ba27a92af55e?ref=https%3A%2F%2Fwww.linkedin.com%2F",
    badgeColor: "from-blue-500 to-cyan-600",
  },
  {
    id: "aws-genai",
    name: "AWS Partner: Generative AI Essentials",
    organization: "Amazon Web Services",
    date: "Sep 2025",
    credentialUrl: "https://www.credly.com/badges/d2da85ec-e8c3-49f5-b23a-934a3e0413a5/linked_in_profile",
    badgeColor: "from-amber-500 to-yellow-600",
  },
];

export const achievements: Achievement[] = [
  {
    id: "promotion",
    title: "Rapid Promotion at Cognizant",
    description:
      "Promoted from Analyst Trainee to Junior System Engineer within 4 months — recognized for strong technical performance and training excellence.",
    icon: "TrendingUp",
    date: "2025",
  },
  {
    id: "training",
    title: "Cognizant Training Graduate",
    description:
      "Successfully completed Cognizant's intensive training program and deployed to a live enterprise client project.",
    icon: "GraduationCap",
    date: "2025",
  },
  {
    id: "api-integration",
    title: "30+ API Integrations",
    description:
      "Architected and delivered frontend integrations for 30+ third-party APIs in a production SaaS platform at DevPeak Innovations.",
    icon: "Zap",
    date: "2024–2025",
  },
  {
    id: "opensource",
    title: "Open Source Contributor",
    description:
      "Contributed Figma design assets to open-source applications hosted on GitHub through DevPeak Innovations.",
    icon: "Heart",
    date: "2024–2025",
  },
  {
    id: "competitive",
    title: "Competitive Coding",
    description:
      "Earned HackerRank certifications by demonstrating strong problem-solving skills, algorithmic thinking, and proficiency in coding challenges. Regularly practice data structures and algorithms to improve programming efficiency.",
    icon: "Trophy",
    isPlaceholder: false,
  },
  {
    id: "badges",
    title: "Platform Badges",
    description:
      "Received industry-recognized digital badges for successfully completing professional learning programs and validating technical expertise in modern software development practices.",
    icon: "Award",
    isPlaceholder: false,
  },
];

export const education: Education[] = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    institution: "Chandigarh University",
    location: "Mohali, Punjab",
    duration: "2024 – 2026",
    status: "completed",
    highlights: ["Focus on software engineering and web technologies", "Concurrent industry experience at DevPeak & Cognizant"],
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Chandigarh University",
    location: "Mohali, Punjab",
    duration: "2021 – 2024",
    status: "completed",
    highlights: ["Foundation in programming, databases, and web development"],
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const resumeSuggestions = [
  "Add your GitHub profile URL — recruiters expect to see code samples for frontend roles.",
  "Quantify impact where possible (e.g., 'Reduced sign-up friction by 40%' instead of 'eliminating manual credential entry').",
  "Align job title consistently: resume says 'System Engineer' but LinkedIn shows 'Junior System Engineer'.",
  "Include the Cognizant Analyst Trainee role explicitly — the rapid promotion story is a strong differentiator.",
  "Add GitHub and live demo links for each project; hiring managers want clickable proof of work.",
  "Add a 'Backend & Databases' section only if you have real project experience — otherwise remove or mark as 'learning'.",
  "Include credential verification URLs for all certifications (Credly, AWS, Microsoft Learn).",
  "Consider adding LeetCode/HackerRank profile if you have competitive coding activity.",
  "Mention specific enterprise client domain (if non-confidential) to add context to Cognizant work.",
  "Add 1–2 bullet points with metrics per role (team size, users served, performance improvements).",
];
