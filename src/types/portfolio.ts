import type { LucideIcon } from "lucide-react";

export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  category: "AI" | "Hospitality" | "Enterprise" | "Healthcare";
  accent: string;
};

export type SkillGroup = {
  title: string;
  skills: string[];
  icon: LucideIcon;
};

export type TimelineItem = {
  title: string;
  period: string;
  institution: string;
  meta?: string;
};
