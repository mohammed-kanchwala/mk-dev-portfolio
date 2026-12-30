import { ExperienceItem, PrincipleItem, Profile, SkillCategory, ProjectItem } from './types';

export const PROFILE: Profile = {
  name: "Mohammed Kanchwala",
  title: "Software Engineer",
  location: "Glasgow, United Kingdom",
  email: "mohammed.kanchwala@outlook.com",
  linkedin: "https://www.linkedin.com/in/mohammed-kanchwala/",
  github: "https://github.com/mohammed-kanchwala",
  leetcode: "https://leetcode.com/u/mohammed-kanchwala/",
  resume: "/Mohammed_Kanchwala_Resume.pdf",
  summary: "I've been building software for 12 years, mostly in banking and payments. In banking, one person does the work and someone else checks it before it goes through. That's how I use AI too. It does the work, I check it."
};

export const SKILLS: SkillCategory[] = [
  {
    category: "Core & Frontend",
    skills: ["Java", "JavaScript", "TypeScript", "Python", "React", "Angular", "HTML/CSS"]
  },
  {
    category: "Backend & Database",
    skills: ["Spring Boot", "Node.js", "MongoDB", "Cassandra", "Redis", "MS-SQL", "PostgreSQL", "Oracle DB", "MySQL", "Kafka"]
  },
  {
    category: "DevOps & Cloud",
    skills: ["AWS", "Docker", "Kubernetes", "Jenkins", "Terraform", "Dynatrace", "Maven", "Gradle"]
  },
  {
    category: "Practices & Tools",
    skills: ["Agile/Scrum", "TDD", "JUnit", "Jira", "Confluence", "Apache Spark", "Microservices", "Data Structures & Algorithms"]
  },
  {
    category: "AI & Agents",
    skills: ["AI Agents", "Claude Code", "MCP", "RAG", "Prompt Engineering"]
  }
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    id: '1',
    title: "Stop typing it twice",
    description: "Find the job you keep doing by hand, and fix that one first.",
    color: '#E8662B',
    iconName: 'Repeat'
  },
  {
    id: '2',
    title: "AI with the brakes on",
    description: "It shows me what it's about to do, and I say yes or no. There's always an off switch.",
    color: '#1C7F73',
    iconName: 'ShieldCheck'
  },
  {
    id: '3',
    title: "Change without drama",
    description: "Before anything goes live, I ask how we'd undo it.",
    color: '#F2C36B',
    iconName: 'Undo2'
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'jp-morgan',
    role: "Software Engineer III",
    company: "JPMorgan Chase",
    location: "Glasgow, UK",
    period: "November 2022 - Present",
    tags: [],
    achievements: []
  },
  {
    id: 'dp-world',
    role: "Software Developer",
    company: "DP World (via INTECH)",
    location: "Dubai, UAE",
    period: "April 2020 - November 2022",
    tags: ["Java", "Integration", "Microservices", "Docker", "Agile/Scrum"],
    achievements: [
      "Worked on a terminal operating system, and on a platform that joined several systems together so people had less to type in. Manual inputs went down by 40%.",
      "Took work all the way from the first requirements to release."
    ]
  },
  {
    id: 'nagarro',
    role: "Software Developer",
    company: "Nagarro",
    location: "Dubai, UAE",
    period: "February 2017 - February 2020",
    tags: ["Java", "Spring Boot", "Mobile Payments", "Agile/Scrum", "Support"],
    achievements: [
      "Joined as part of Farabi, which Nagarro later acquired.",
      "Built payment features for banking, including Apple Pay and Google Pay.",
      "Looked after the software once it was live too, and support tickets dropped by 30%. Our team won Best Agile Squad."
    ]
  },
  {
    id: 'gatesoft',
    role: "Software Developer",
    company: "Gatesoft Solutions",
    location: "Ahmedabad, India",
    period: "September 2014 - February 2017",
    tags: ["Java", "JavaScript", "HTML/CSS", "Security", "SQL"],
    achievements: [
      "Built features from front to back, ran releases, and worked on login sessions and security."
    ]
  }
];

export const EDUCATION = {
  degree: "Bachelor of Engineering, Information Technology",
  school: "Pune University, India",
  period: "August 2007 - June 2011",
  certification: "AWS Certified Cloud Practitioner"
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'planner-2027',
    title: "2027 Planner",
    description: "A planner for tasks, goals, habits, money and a journal, in six visual styles. It works offline and keeps data on your device, or syncs it to your own private GitHub repository.",
    technologies: ["React", "JavaScript", "Vite", "PWA"],
    githubUrl: "https://github.com/mohammed-kanchwala/our-2027-planner",
    demoUrl: "https://our-2027-planner.netlify.app",
  },
  {
    id: 'movie-api',
    title: "Movie API",
    description: "A REST API for searching movies page by page, built on top of the OMDb service.",
    technologies: ["Java", "Spring Boot", "Redis"],
    githubUrl: "https://github.com/mohammed-kanchwala/movie-api-application",
  },
  {
    id: 'mobile-api',
    title: "Mobile API",
    description: "A REST API for searching mobile phones by brand, price, release date and other details, with Swagger docs and JUnit tests.",
    technologies: ["Java", "Spring Boot", "Swagger", "JUnit"],
    githubUrl: "https://github.com/mohammed-kanchwala/Mobile-API",
  },
  {
    id: 'finance-tracker',
    title: "Finance Tracker",
    description: "A web app for recording income and expenses, with charts for monthly spending and account balance.",
    technologies: ["React", "TypeScript", "Tailwind", "Chart.js"],
    githubUrl: "https://github.com/mohammed-kanchwala/finance-tracker",
  }
];
