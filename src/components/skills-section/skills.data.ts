import {
  Bot,
  BrainCircuit,
  CheckCircle2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  MessageSquareCode,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface SkillLeaf {
  name: string;
  iconify?: string;
  lucide?: LucideIcon;
}

export interface SkillBranch {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  categoryIcon: LucideIcon;
  skills: SkillLeaf[];
}

export const SKILL_TREE_BRANCHES: SkillBranch[] = [
  {
    id: "backend-runtime",
    index: "01",
    title: "Backend & APIs",
    subtitle: "Server runtimes, frameworks & contracts",
    categoryIcon: Server,
    skills: [
      { name: "Node.js", iconify: "simple-icons:nodedotjs" },
      { name: "TypeScript", iconify: "simple-icons:typescript" },
      { name: "Express.js", iconify: "simple-icons:express" },
      { name: "NestJS", iconify: "simple-icons:nestjs" },
      { name: "Next.js", iconify: "simple-icons:nextdotjs" },
      { name: "GraphQL", iconify: "simple-icons:graphql" },
      { name: "Swagger", iconify: "simple-icons:swagger" },
    ],
  },
  {
    id: "data-cloud",
    index: "02",
    title: "Data & Cloud",
    subtitle: "Storage, caching & deployment pipelines",
    categoryIcon: Database,
    skills: [
      { name: "PostgreSQL", iconify: "simple-icons:postgresql" },
      { name: "MongoDB", iconify: "simple-icons:mongodb" },
      { name: "Prisma", iconify: "simple-icons:prisma" },
      { name: "Redis", iconify: "simple-icons:redis" },
      { name: "Docker", iconify: "simple-icons:docker" },
      { name: "AWS", iconify: "simple-icons:amazonaws" },
      { name: "Vercel", iconify: "simple-icons:vercel" },
      { name: "Firebase", iconify: "simple-icons:firebase" },
      { name: "Git & GitHub", iconify: "simple-icons:github" },
    ],
  },
  {
    id: "agentic-skills",
    index: "03",
    title: "Agentic Skills",
    subtitle: "AI workflows, tooling & orchestration",
    categoryIcon: Bot,
    skills: [
      { name: "Prompt Architecture", lucide: Sparkles },
      { name: "Multi-Agent Workflows", lucide: Workflow },
      { name: "MCP & Tool Calling", lucide: Wrench },
      { name: "Context Engineering", lucide: BrainCircuit },
      { name: "Automated Verification", lucide: ShieldCheck },
      { name: "AI-Assisted Refactoring", lucide: Cpu },
    ],
  },
  {
    id: "soft-skills",
    index: "04",
    title: "Soft Skills",
    subtitle: "Engineering mindset & collaboration",
    categoryIcon: Users,
    skills: [
      { name: "Systemic Problem Solving", lucide: Layers },
      { name: "Technical Communication", lucide: MessageSquareCode },
      { name: "Ownership & Consistency", lucide: CheckCircle2 },
      { name: "Debugging & Root Cause", lucide: GitBranch },
      { name: "Team Collaboration", lucide: Users },
    ],
  },
];
