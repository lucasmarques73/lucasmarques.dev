/**
 * Conteúdo da home e do currículo resumido. Edite aqui para mudar textos,
 * números, experiência e stack sem mexer nos componentes.
 */

export const profile = {
  eyebrow: "Senior Software Engineer · Brazil, remote",
  headline: "Backend systems that stay reliable at scale.",
  intro:
    "I'm Lucas Marques. For 8+ years I have built cloud-native applications with Node.js, TypeScript and AWS, designing distributed and event-driven systems. My current focus is backend, software architecture and AI.",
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
    value: "Event-driven",
    label: "Lambda, SQS and SNS to improve scalability and reliability.",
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
      "Modernizing a legacy platform. I design and maintain bounded contexts integrated through HTTP APIs, working with distributed teams across several countries.",
    tech: "Bounded contexts · HTTP APIs · Scrum",
  },
  {
    period: "Jul 2020 – Aug 2025",
    role: "Software Engineer",
    company: "Gupy",
    summary:
      "Developed and evolved a high-volume communication platform that processes over 800k emails per day, with event-driven solutions, CI/CD pipelines and automated tests.",
    tech: "AWS Lambda · SQS · SNS · Node.js · TypeScript",
  },
  {
    period: "Jul 2019 – Aug 2020",
    role: "Software Engineer",
    company: "Lambda3",
    summary:
      "A desktop application that records video and syncs it with cloud services, plus backend integrations for client workflows.",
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

export const stack: StackGroup[] = [
  { title: "Backend", items: "Node.js, TypeScript, NestJS, Fastify, Express" },
  {
    title: "Cloud and infrastructure",
    items: "AWS (Lambda, SQS, SNS, ECS, S3), Terraform, Docker",
  },
  {
    title: "Data",
    items: "PostgreSQL, MySQL, MariaDB, DynamoDB, Redis",
  },
  {
    title: "Quality and delivery",
    items: "Jest, Vitest, TDD, GitHub Actions, Jenkins, GitLab CI",
  },
  { title: "Frontend", items: "React, TanStack Query, Redux, Electron" },
];
