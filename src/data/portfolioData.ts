export interface NavItem {
  id: string;
  label: string;
  path: string;
}

export interface ExpertiseGroup {
  category: string;
  items: string[];
}

export type ProjectVisualVariant = 'aura' | 'decision-agent' | 'crowdsafety' | 'chatgpt-cms';

export interface ProjectItem {
  number: string;
  title: string;
  subtitle: string;
  date?: string;
  achievement?: string;
  description: string;
  contributions: string[];
  technologies: string[];
  visualVariant: ProjectVisualVariant;
  /**
   * Replace `screenshotSrc` with a real image path (e.g. "/images/projects/aura.png")
   * when project screenshots are ready. Leave undefined to render the neutral placeholder.
   */
  screenshotSrc?: string;
  screenshotAlt?: string;
  /**
   * Repository URL for the project.
   */
  githubUrl: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  metricLabel: string;
  metricValue: string;
}

export interface AchievementItem {
  rank: string;
  title: string;
  detail: string;
  organizer?: string;
  date?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'expertise', label: 'Expertise', path: '/expertise' },
  { id: 'projects', label: 'Projects', path: '/projects' },
  { id: 'education', label: 'Education', path: '/education' },
  { id: 'achievements', label: 'Achievements', path: '/achievements' },
  { id: 'contact', label: 'Contact', path: '/contact' },
];

export const PROFILE = {
  brandName: 'MOHAMED JIBURAN S',
  heroLabel: "HELLO, I'M MOHAMED JIBURAN",
  heroHeading: 'Building Intelligent Solutions Through AI & Technology.',
  heroDescription:
    'AI/ML Engineer and Software Developer focused on building practical intelligent applications, data-driven solutions and scalable software experiences.',
  location: 'Coimbatore, Tamil Nadu, India.',
  availability: 'Open to opportunities in AI/ML and Software Development.',
  photoSrc: '/images/mohamed-jiburan.jpg',
  photoAlt: 'Portrait photograph of Mohamed Jiburan S',
  resumeUrl: '/resume/Mohamed_Jiburan_S_Resume.pdf',
  resumeFileName: 'Mohamed_Jiburan_S_Resume.pdf',
};

export const ABOUT = {
  sectionLabel: '01 / ABOUT ME',
  heading: 'A little about me.',
  paragraphs: [
    'Final-year Computer Science (Artificial Intelligence and Machine Learning) student at Sri Krishna College of Technology, Coimbatore.',
    'I build practical technology solutions by combining artificial intelligence, machine learning, data-driven insights, and full-stack development. Interested in developing intelligent applications that solve real-world problems through thoughtful engineering and innovation.',
  ],
};

export const EXPERTISE = {
  sectionLabel: '02 / TECHNICAL EXPERTISE',
  heading: 'Tools and technologies I work with.',
  groups: [
    {
      category: 'Programming Languages',
      items: ['Java', 'Python', 'C++'],
    },
    {
      category: 'Machine Learning & AI',
      items: [
        'PyTorch',
        'TensorFlow',
        'Scikit-learn',
        'XGBoost',
        'CatBoost',
        'LightGBM',
        'RAG',
        'LLM Integration',
      ],
    },
    {
      category: 'Data Science',
      items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Plotly'],
    },
    {
      category: 'Frontend Development',
      items: ['React.js', 'Bootstrap', 'Material UI'],
    },
    {
      category: 'Backend Development',
      items: ['Spring Boot', 'FastAPI', 'Flask', 'REST APIs'],
    },
    {
      category: 'Databases',
      items: ['MySQL', 'SQLite'],
    },
  ] as ExpertiseGroup[],
};

export const PROJECTS_SECTION = {
  sectionLabel: '03 / SELECTED WORK',
  heading: "Things I've built.",
  description:
    'A selection of projects where I combine engineering, artificial intelligence and problem-solving to build practical applications.',
};

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    title: 'AURA Intelligence',
    subtitle: 'Medical Device Predictive Maintenance Platform',
    date: 'August 2026',
    description:
      'An AI-powered biomedical equipment reliability platform designed to monitor subsystem health, predict equipment failures, and estimate Remaining Useful Life (RUL).',
    contributions: [
      'Developed an ensemble ML pipeline using XGBoost, CatBoost, LightGBM and Random Forest.',
      'Implemented TreeSHAP explainability and Isolation Forest anomaly detection.',
      'Built 29+ secured FastAPI REST and WebSocket endpoints.',
      'Integrated an LLM-powered RAG advisor for automated repair protocols.',
    ],
    technologies: [
      'React',
      'Python',
      'FastAPI',
      'XGBoost',
      'CatBoost',
      'LightGBM',
      'Random Forest',
      'RAG',
      'SQLite',
    ],
    visualVariant: 'aura',
    screenshotSrc: '/images/projects/aura-intelligence.jpg',
    screenshotAlt: 'AURA Intelligence – Medical Device Predictive Maintenance Platform dashboard screenshot',
    githubUrl: 'https://github.com/Mohamed-Jiburan/Aura-Intelligence-Platform',
  },
  {
    number: '02',
    title: 'AI Specialization Decision Agent',
    subtitle: 'AI-Powered Career Recommendation Platform',
    date: 'February 2026',
    achievement: 'Second Prize – Gidy AgentX Hackathon.',
    description:
      'An AI-powered career recommendation platform that helps users identify suitable technology specializations and generate personalized learning roadmaps.',
    contributions: [
      'Developed a React onboarding and career recommendation platform.',
      'Covered 14+ technology roles across five domains.',
      'Built 10+ JWT-secured FastAPI endpoints.',
      'Implemented career comparison, roadmap generation and PDF export.',
    ],
    technologies: ['React', 'FastAPI', 'SQLite', 'JWT', 'LLM Integration'],
    visualVariant: 'decision-agent',
    screenshotSrc: '/images/projects/ai-specialization-agent.png',
    screenshotAlt: 'AI Specialization Decision Agent – career recommendation platform screenshot',
    githubUrl: 'https://github.com/Mohamed-Jiburan/AI-Specialization-agent',
  },
  {
    number: '03',
    title: 'CrowdSafety.AI',
    subtitle: 'CrowdOS – Tactical Command Center Platform',
    description:
      'An AI-powered crowd monitoring and safety platform designed to estimate crowd density, identify potential stampede risks, and support emergency response through real-time monitoring and geospatial visualization.',
    contributions: [
      'Integrated P2PNet and YOLO-based crowd monitoring and density estimation.',
      'Developed real-time crowd-risk monitoring with LOW, WARNING and CRITICAL alert levels.',
      'Built Flask-based backend services for monitoring, alert management and emergency triggers.',
      'Integrated a Leaflet-based tactical map, alerts, notifications and emergency response features.',
    ],
    technologies: [
      'Python',
      'Flask',
      'P2PNet',
      'YOLO',
      'JavaScript',
      'Leaflet',
      'REST APIs',
      'Twilio',
    ],
    visualVariant: 'crowdsafety',
    screenshotSrc: '/images/projects/crowdsafety-ai.jpg',
    screenshotAlt: 'CrowdSafety.AI – CrowdOS Tactical Command Center real-time map screenshot',
    githubUrl: 'https://github.com/Mohamed-Jiburan/CrowdSafety-AI',
  },
  {
    number: '04',
    title: 'ChatGPT Conversation Management System',
    subtitle: 'Full-Stack AI Chat Application',
    date: 'September 2025',
    description:
      'A full-stack AI chat platform that enables secure conversation management with persistent storage and LLM-powered interactions.',
    contributions: [
      'Developed a React frontend and Spring Boot backend.',
      'Implemented JWT authentication and role-based authorization.',
      'Integrated Groq LLM API through REST endpoints.',
      'Designed a layered backend architecture with secure API operations.',
    ],
    technologies: ['React', 'Spring Boot', 'MySQL', 'JWT', 'Groq API'],
    visualVariant: 'chatgpt-cms',
    screenshotSrc: '/images/projects/chatgpt-cms.jpg',
    screenshotAlt: 'ChatGPT Conversation Management System – full-stack AI chat dashboard screenshot',
    githubUrl: 'https://github.com/Mohamed-Jiburan/ChatGPT-Conversation-Management-System',
  },
];

export const EDUCATION = {
  sectionLabel: '04 / EDUCATION',
  heading: 'Academic background.',
  items: [
    {
      institution: 'Sri Krishna College of Technology',
      degree:
        'Bachelor of Engineering – Computer Science (Artificial Intelligence and Machine Learning)',
      period: 'September 2023 – May 2027 (Expected)',
      location: 'Coimbatore, Tamil Nadu',
      metricLabel: 'CGPA',
      metricValue: '7.92/10',
    },
    {
      institution: 'SKV Higher Secondary School',
      degree: 'Higher Secondary Certificate – PCMB',
      period: 'June 2022 – May 2023',
      location: 'Namakkal, Tamil Nadu',
      metricLabel: 'Percentage',
      metricValue: '89%',
    },
  ] as EducationItem[],
};

export const ACHIEVEMENTS = {
  sectionLabel: '05 / ACHIEVEMENTS',
  heading: 'Milestones and recognition.',
  awards: [
    {
      rank: '01',
      title: '1st Prize – IDEAthon 2026',
      detail: 'AI/ML Prototype – Smart Infrastructure Solutions.',
      organizer: 'Kumaraguru College of Technology.',
      date: 'March 2026',
    },
    {
      rank: '02',
      title: '2nd Prize – Gidy AgentX Hackathon 2026',
      detail: 'AI Specialization Decision Agent.',
      date: 'February 2026',
    },
  ] as AchievementItem[],
};

export const CONTACT = {
  sectionLabel: '06 / GET IN TOUCH',
  heading: "Let's build something meaningful.",
  description:
    'Interested in building intelligent applications, exploring innovative ideas, and solving real-world engineering challenges. Feel free to connect with me.',
  opportunities: [
    'Artificial Intelligence & Machine Learning.',
    'Data Science & Analytics.',
    'Software Engineering & Full-Stack Development.',
  ],
  email: 'jiburanofficial@gmail.com',
  linkedin: 'https://linkedin.com/in/jiburan-s',
  github: 'https://github.com/Mohamed-Jiburan',
};

export const FOOTER = {
  brandName: 'MOHAMED JIBURAN S',
  tagline: 'Building intelligent solutions through AI & technology.',
};
