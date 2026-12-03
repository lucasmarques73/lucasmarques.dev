/**
 * Conteúdo da home e do currículo resumido. Edite aqui para mudar textos,
 * números, experiência e stack sem mexer nos componentes.
 */

export const profile = {
  role: "Senior Software Engineer",
  location: "Brazil, remote",
  headline: "Backend systems that stay reliable at scale.",
  intro:
    "I'm Lucas Marques. For 8+ years I have built cloud-native applications with Node.js, TypeScript and AWS, designing distributed and event-driven systems. My current focus is backend and software architecture, and I'm exploring AI agents.",
  contactHeadline: "Let's talk about backend, architecture and AI.",
};

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  {
    value: "8+",
    label: "years building scalable cloud-native applications.",
  },
  {
    value: "800k+",
    label: "emails a day on the platform I developed and evolved at Gupy.",
  },
  {
    value: "5s → 200ms",
    label: "user list page load time after a database migration at dsm-firmenich.",
  },
];

export type DiagramNode = { label: string; tip: string; highlight?: boolean };

/** Fluxo ilustrativo do hero. O último nó fica abaixo do penúltimo. */
export const diagram: DiagramNode[] = [
  {
    label: "Producer service",
    tip: "Publishes an event instead of calling each consumer directly.",
  },
  { label: "SNS topic", tip: "Fans the event out to every subscriber." },
  {
    label: "SQS queue",
    tip: "Buffers messages so traffic spikes don't hit the worker.",
  },
  {
    label: "Lambda worker",
    tip: "Processes each message and retries on failure.",
    highlight: true,
  },
  { label: "DynamoDB table", tip: "Stores the result of the processing." },
];

export type Job = {
  period: string;
  role: string;
  company: string;
  summary: string;
  tech: string;
};

export const experience: Job[] = [
  {
    period: "Sep 2025 – Present",
    role: "Senior Software Engineer",
    company: "dsm-firmenich",
    summary:
      "Modernizing a legacy platform with distributed teams across several countries. With the team, I migrated part of it from a NoSQL to a relational database, with a new API and frontend, which brought new features and cut the user list page's load time from about 5s to 200ms. In a team hackathon, we created GitHub Copilot skills, now in use, for technical refinement, implementation, backend quality and pull requests.",
    tech: "TypeScript · NestJS · React · AWS",
  },
  {
    period: "Aug 2020 – Aug 2025",
    role: "Software Engineer → Senior Software Engineer",
    company: "Gupy",
    summary:
      "Joined as a mid-level engineer and was promoted to senior in Nov 2023. As usage grew, we rebuilt the email pipeline, moving from workers in pods to AWS Lambda, and went from about 400k to over 800k emails a day. As a senior, I helped build a unified login with Keycloak across Gupy and two acquired companies, migrating all customer accounts and supporting SAML SSO for dozens of enterprise customers. I also helped reduce duplicate messages on reprocessing with idempotency keys, and we monitored queues, DLQs and service health with Datadog dashboards and alarms.",
    tech: "Node.js · TypeScript · AWS Lambda · SQS · SNS · Keycloak · SAML · Next.js · Datadog",
  },
  {
    period: "Jul 2019 – Aug 2020",
    role: "Software Engineer",
    company: "Lambda3",
    summary:
      "A desktop application that recorded video locally and synced it to the cloud, even on unstable connections, plus backend integrations for client workflows.",
    tech: "Electron · React · Redux · Node.js · C# .NET",
  },
  {
    period: "Sep 2018 – Jul 2019",
    role: "Software Engineer",
    company: "RedVentures",
    summary:
      "Backend services and AWS Lambda functions to automate account and payment workflows, with infrastructure written in Terraform.",
    tech: "Go · Node.js · AWS Lambda · Terraform",
  },
  {
    period: "Sep 2017 – Sep 2018",
    role: "Software Developer and PHP Instructor",
    company: "4Linux",
    summary:
      "Maintained internal business applications and taught in-person PHP courses, from fundamentals to Laravel.",
    tech: "PHP · Laravel · Teaching",
  },
];

export type StackGroup = { title: string; items: string };

/** O que uso no trabalho. Seis grupos fecham a grade de três colunas. */
export const stack: StackGroup[] = [
  {
    title: "Backend and architecture",
    items:
      "TypeScript, Node.js, NestJS, Fastify, Express, Keycloak (SAML SSO), event-driven systems, bounded contexts",
  },
  {
    title: "Cloud and infrastructure",
    items: "AWS (Lambda, SQS, SNS, ECS, S3), Terraform, Docker",
  },
  { title: "Data", items: "PostgreSQL, DynamoDB, MySQL, Redis" },
  {
    title: "AI",
    items:
      "Claude Code, GitHub Copilot (including custom skills), Codex",
  },
  {
    title: "Quality and delivery",
    items: "Jest, Vitest, TDD, GitHub Actions, GitLab CI, Datadog",
  },
  { title: "Frontend", items: "React, Next.js, TanStack Query, Orval" },
];

/** Tecnologias que uso só nos projetos pessoais. */
export const sideProjectStack: StackGroup = {
  title: "In side projects",
  items:
    "Hono, Tailwind CSS, Turso (SQLite), Drizzle, Firestore, Netlify, Hermes Agent",
};
