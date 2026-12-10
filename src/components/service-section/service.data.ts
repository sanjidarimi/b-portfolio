import {
  Activity,
  CloudCog,
  Database,
  Lock,
  Radio,
  Terminal,
  type LucideIcon,
} from "lucide-react";

export interface BackendService {
  id: string;
  index: string;
  title: string;
  shortSummary: string;
  description: string;
  deliverables: string[];
  stack: string[];
  icon: LucideIcon;
}

export const BACKEND_SERVICES: BackendService[] = [
  {
    id: "api-architecture",
    index: "01",
    title: "API Architecture & Development",
    shortSummary: "RESTful endpoints built for clarity and scale.",
    description:
      "Designing and implementing predictable, well-documented backend APIs using Node.js, Express.js, and Next.js route handlers. Every endpoint is structured with strict request validation, clean error contracts, and OpenAPI/Swagger documentation.",
    deliverables: [
      "Versioned RESTful API endpoints",
      "Schema validation with Zod / TypeScript types",
      "Interactive Swagger / OpenAPI documentation",
      "Consistent error handling and status codes",
    ],
    stack: ["Node.js", "Express.js", "TypeScript", "Swagger", "Next.js"],
    icon: Terminal,
  },
  {
    id: "database-design",
    index: "02",
    title: "Database Design & Optimization",
    shortSummary: "Normalized schemas, indexing, and reliable data modeling.",
    description:
      "Structuring relational and document databases that stay fast as data grows. From ER modeling and Prisma migrations to query tuning and indexing strategies, your data layer remains consistent and maintainable.",
    deliverables: [
      "Relational & NoSQL schema architecture",
      "Safe schema migrations and seed scripts",
      "Query profiling and composite indexing",
      "Transaction management and data integrity",
    ],
    stack: ["PostgreSQL", "MongoDB", "Prisma", "SQL"],
    icon: Database,
  },
  {
    id: "auth-security",
    index: "03",
    title: "Authentication & System Security",
    shortSummary: "Protected routes, token flows, and access control.",
    description:
      "Securing server-side applications with battle-tested authentication and authorization patterns. Implementing JWT access/refresh rotation, OAuth2 flows, role-based access control, and rate limiting to protect user data.",
    deliverables: [
      "JWT & OAuth2 authentication flows",
      "Role-based access control (RBAC) middleware",
      "Rate limiting, CORS, and security headers",
      "Password hashing and session invalidation",
    ],
    stack: ["JWT", "OAuth2", "Firebase Auth", "Express Middleware"],
    icon: Lock,
  },
  {
    id: "performance-caching",
    index: "04",
    title: "Caching & Performance Tuning",
    shortSummary: "Lower latency with Redis caching and background jobs.",
    description:
      "Eliminating bottlenecks in slow endpoints and heavy database queries. Using Redis caching layers, asynchronous job queues, and pagination strategies to keep response times fast under concurrent load.",
    deliverables: [
      "Redis read/write-through caching strategies",
      "Background workers and asynchronous queues",
      "Cursor-based pagination and payload trimming",
      "Connection pooling and memory optimization",
    ],
    stack: ["Redis", "Node.js", "PostgreSQL", "BullMQ"],
    icon: Activity,
  },
  {
    id: "cloud-deployment",
    index: "05",
    title: "Cloud Deployment & DevOps",
    shortSummary: "Containerized services, CI/CD, and production hosting.",
    description:
      "Taking backend services smoothly from local development to production. Setting up Docker containers, automated GitHub Actions workflows, environment management, and deployments on AWS or Vercel.",
    deliverables: [
      "Multi-stage Dockerfiles & compose setups",
      "CI/CD pipelines via GitHub Actions",
      "AWS & Vercel production deployments",
      "Structured logging and health-check endpoints",
    ],
    stack: ["Docker", "AWS", "Vercel", "GitHub", "Git"],
    icon: CloudCog,
  },
  {
    id: "realtime-webhooks",
    index: "06",
    title: "Realtime & Event Pipelines",
    shortSummary: "WebSockets, webhooks, and third-party integrations.",
    description:
      "Building responsive real-time features and reliable third-party integrations. Implementing WebSocket channels, verified webhook consumers with idempotency keys, and payment or notification pipelines.",
    deliverables: [
      "Bi-directional WebSocket event channels",
      "Signature-verified webhook receivers",
      "Idempotent payment & notification workflows",
      "Retry logic and dead-letter error handling",
    ],
    stack: ["WebSockets", "Firebase", "REST Webhooks", "Node.js"],
    icon: Radio,
  },
];
