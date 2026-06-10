import {
  Braces,
  Code2,
  Database,
  GraduationCap,
  Layers3,
  MonitorSmartphone,
  PenTool,
  ServerCog,
  Wrench
} from "lucide-react";
import type { Project, SkillGroup, TimelineItem } from "@/types/portfolio";

export const navItems = ["About", "Projects", "Skills", "Education", "Contact"];

export const stats = [
  { value: 5, suffix: "+", label: "Major Academic Projects" },
  { value: 4, suffix: "+", label: "Years of IT Education" },
  { value: 10, suffix: "+", label: "Technologies Learned" },
  { value: 1, suffix: "", label: "Open For Graduate Opportunities", display: "Open" }
];

export const projects: Project[] = [
  {
    id: "01",
    title: "AI-Driven Optical E-Commerce Platform",
    description:
      "A smart e-commerce platform developed for Eye To Eye Opticians featuring virtual eyewear try-on technology, AI-powered recommendations, customer management, and online purchasing functionality.",
    technologies: ["React", "Python", "AI", "MySQL"],
    category: "AI",
    accent: "from-cyan-400 to-violet-500"
  },
  {
    id: "02",
    title: "Ocean View Resort Hotel Management System",
    description:
      "Hotel management system developed to manage reservations, guest records, room availability, billing, and hotel operations.",
    technologies: ["JSP", "Java", "MongoDB"],
    category: "Hospitality",
    accent: "from-emerald-400 to-cyan-500"
  },
  {
    id: "03",
    title: "Cozy Comfort SOC Solution",
    description:
      "Service-Oriented Computing solution connecting manufacturers, distributors, and sellers through integrated services and APIs.",
    technologies: [".NET", "REST API", "SQL Server"],
    category: "Enterprise",
    accent: "from-amber-300 to-rose-500"
  },
  {
    id: "04",
    title: "The Royal Grand Hotel Management System",
    description:
      "Comprehensive hotel management solution designed to improve customer service and operational efficiency.",
    technologies: ["HTML", "PHP", "MySQL"],
    category: "Hospitality",
    accent: "from-fuchsia-400 to-sky-500"
  },
  {
    id: "05",
    title: "Care Compass Hospitals Management System",
    description:
      "Hospital management system designed to streamline patient registration, appointments, medical records, staff management, and hospital operations.",
    technologies: ["PHP", "MySQL", "HTML", "CSS"],
    category: "Healthcare",
    accent: "from-lime-300 to-teal-500"
  }
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Tailwind CSS"],
    icon: MonitorSmartphone
  },
  {
    title: "Backend",
    skills: ["Java", "Python", ".NET", "R"],
    icon: ServerCog
  },
  {
    title: "Database",
    skills: ["MySQL", "SQL Server"],
    icon: Database
  },
  {
    title: "Tools & Platforms",
    skills: ["GitHub", "Figma", "VS Code", "IntelliJ IDEA", "Jupyter Notebook", "Canva"],
    icon: Wrench
  }
];

export const education: TimelineItem[] = [
  {
    title: "BSc (Hons) Software Engineering",
    period: "2025 - Present",
    institution: "ICBT Campus",
    meta: "Cardiff Metropolitan University (UK)"
  },
  {
    title: "Higher Diploma in Software Engineering",
    period: "2023 - 2025",
    institution: "ICBT Campus",
    meta: "Completed"
  },
  {
    title: "Diploma in Information Technology",
    period: "2023",
    institution: "ICBT Campus, Nugegoda"
  },
  {
    title: "Diploma in English",
    period: "2023",
    institution: "Seagis Campus, Nugegoda"
  },
  {
    title: "G.C.E Advanced Level",
    period: "2022/2023",
    institution: "Anula Vidyalaya",
    meta: "Nugegoda"
  },
  {
    title: "G.C.E Ordinary Level",
    period: "2019",
    institution: "Central College",
    meta: "Piliyandala"
  }
];

export const certifications = [
  {
    title: "Professional Certificate in Artificial Intelligence",
    issuer: "IIT Colombo",
    period: "Nov 2025 - Feb 2026",
    icon: Layers3
  },
  {
    title: "Professional Certificate in Java Programming",
    issuer: "IIT Colombo",
    period: "Jan 2025 - Apr 2025",
    icon: Braces
  },
  {
    title: "Professional Certificate in Web Development",
    issuer: "IIT Colombo",
    period: "Jul 2024 - Oct 2024",
    icon: Code2
  }
];

export const careerInterests = [
  { label: "Software Engineering", icon: GraduationCap },
  { label: "Frontend Development", icon: PenTool },
  { label: "Web Development", icon: Code2 }
];
