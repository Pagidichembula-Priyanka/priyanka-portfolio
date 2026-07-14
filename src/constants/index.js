import {
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  GraduationCap,
  Layers3,
  Network,
  Presentation,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

import {
  SiDocker,
  SiFastapi,
  SiFirebase,
  SiFlask,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiScikitlearn,
} from "react-icons/si";

export const profile = {
  name: "Priyanka Pagidichembula",
  title: "Aspiring Machine Learning Engineer | Full Stack Developer",
  email: "23r11a66j9@gcet.edu.in",
  phoneDisplay: "+91 93475 02153",
  phoneLink: "+919347502153",
  linkedin: "https://www.linkedin.com/in/priyanka-pagidichembula",
  github: "https://github.com/Pagidichembula-Priyanka",
  resume: "/Priyanka_Pagidichembula_Resume.pdf",
};

export const navLinks = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "skills", title: "Skills" },
  { id: "projects", title: "Projects" },
  { id: "credentials", title: "Credentials" },
  { id: "contact", title: "Contact" },
];

export const services = [
  {
    title: "Machine Learning",
    description: "Building data-driven solutions using Python, Pandas, NumPy, and Scikit-learn.",
    icon: BrainCircuit,
  },
  {
    title: "Full Stack Development",
    description: "Creating user-focused applications with React, Node.js, Express.js, Flask, and APIs.",
    icon: Layers3,
  },
  {
    title: "AI & Prompt Engineering",
    description: "Working with generative AI workflows, LLM prompts, and AI-powered applications.",
    icon: Bot,
  },
  {
    title: "Backend & Data",
    description: "Developing REST APIs and working with MySQL, MongoDB, Firebase, FastAPI, and Flask.",
    icon: Database,
  },
];

export const education = [
  {
    institution: "Geethanjali College of Engineering and Technology, Cheeryal",
    program: "Bachelor of Technology in CSE [AI & ML]",
    score: "8.0 CGPA",
    period: "Present",
    icon: GraduationCap,
  },
  {
    institution: "Rajiv Gandhi University of Knowledge and Technologies, Basar",
    program: "Senior Secondary",
    score: "7.98 CGPA",
    period: "04/23",
    icon: GraduationCap,
  },
];

export const skillGroups = [
  {
    category: "Languages",
    values: ["C", "Java", "Python", "JavaScript"],
  },
  {
    category: "Frontend",
    values: ["HTML", "CSS", "React.js", "Bootstrap"],
  },
  {
    category: "Backend",
    values: ["Node.js", "Express.js", "Flask"],
  },
  {
    category: "Databases",
    values: ["MySQL", "MongoDB"],
  },
  {
    category: "Machine Learning",
    values: ["Pandas", "NumPy", "Scikit-learn"],
  },
  {
    category: "Tools & Technologies",
    values: ["REST APIs", "Git", "Firebase"],
  },
  {
    category: "Core Concepts",
    values: ["Data Structures", "OOP", "Operating Systems"],
  },
];

export const technologies = [
  {
    name: "Python",
    icon: SiPython,
    color: "#3776ab",
    logoColor: "#3776ab",
  },
  {
    name: "React.js",
    icon: SiReact,
    color: "#61dafb",
    logoColor: "#61dafb",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "#f7df1e",
    logoColor: "#f7df1e",
  },
  {
    name: "FastAPI",
    icon: SiFastapi,
    color: "#009688",
    logoColor: "#009688",
  },
  {
    name: "Flask",
    icon: SiFlask,
    color: "#d9d9d9",
    logoColor: "#ffffff",
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "#68a063",
    logoColor: "#68a063",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "#47a248",
    logoColor: "#47a248",
  },
  {
    name: "MySQL",
    icon: SiMysql,
    color: "#4479a1",
    logoColor: "#4479a1",
  },
  {
    name: "Scikit-learn",
    icon: SiScikitlearn,
    color: "#f7931e",
    logoColor: "#f7931e",
  },
  {
    name: "Docker",
    icon: SiDocker,
    color: "#2496ed",
    logoColor: "#2496ed",
  },
  {
    name: "Firebase",
    icon: SiFirebase,
    color: "#ffca28",
    logoColor: "#ffca28",
  },
  {
    name: "Git",
    icon: SiGit,
    color: "#f05032",
    logoColor: "#f05032",
  },
];
export const experiences = [
  {
    title: "Technical Experience",
    companyName: "AGNIRVA AI",
    date: "07/25",
    icon: BriefcaseBusiness,
    iconBg: "#383e56",
    points: [
      "Applied prompt engineering techniques for Large Language Models (LLMs).",
      "Explored AI platforms for text, image, and audio generation.",
      "Improved output quality by refining prompts and evaluating responses.",
      "Gained practical understanding of generative AI workflows.",
    ],
  },
];

export const projects = [
  {
    name: "Crop Recommendation System – MLOps-Based",
    date: "03/26",
    description:
      "Designed an end-to-end machine learning pipeline for crop recommendation, exposed real-time prediction services through FastAPI, tracked experiments and models with MLflow, and packaged deployment using Docker.",
    tags: ["Python", "Scikit-learn", "FastAPI", "MLflow", "Docker", "GitHub"],
    artwork: "crop",
  },
  {
    name: "Lifeline AI – AI-Based Health Analysis Platform",
    date: "02/26",
    description:
      "Developed a full-stack application for personalized health-risk analysis and fitness recommendations, implemented REST APIs for health data processing, and integrated Groq/Gemini APIs for workout plans, nutrition guidance, and risk analysis.",
    tags: ["React", "FastAPI", "Firebase", "Groq", "Gemini"],
    artwork: "health",
  },
  {
    name: "FactCheck.AI – AI Claim Verification Platform",
    date: "11/25",
    description:
      "Built an AI tool that verifies claims against fact-check datasets, integrated the Google Fact Check API with similarity-based scoring, and developed an interactive Streamlit dashboard for validation results.",
    tags: ["Python", "Streamlit", "Machine Learning", "Google Fact Check API"],
    artwork: "factcheck",
  },
  {
    name: "Price Tracker – Real-Time Price Notifier",
    date: "05/25",
    description:
      "Developed web scrapers for live e-commerce pricing, built REST APIs for historical tracking and comparison, and implemented scheduled alerts for price drops.",
    tags: ["Python", "BeautifulSoup", "Node.js", "MongoDB", "React"],
    artwork: "price",
  },
];

export const credentials = [
  {
    title: "NPTEL - AI Fundamentals",
    detail: "Certification",
    date: "2025",
    icon: BrainCircuit,
  },
  {
    title: "NPTEL - OOP Fundamentals",
    detail: "Certification",
    date: "2024",
    icon: Code2,
  },
  {
    title: "IDS Certified - Blockchain Bootcamp",
    detail: "Certification",
    date: "",
    icon: Network,
  },
  {
    title: "Industry Visits",
    detail: "C-DAC, INCOIS, BSNL",
    date: "",
    icon: Wrench,
  },
  {
    title: "Hackathons & Club Events",
    detail: "Participated in HACKATHONS and Club Events",
    date: "",
    icon: Sparkles,
  },
  {
    title: "Technical Poster Presentation",
    detail: "Participated in Technical Poster Presentation",
    date: "",
    icon: Presentation,
  },
];

export const projectIcons = {
  crop: Sparkles,
  health: ShieldCheck,
  factcheck: ShieldCheck,
  price: Database,
};
