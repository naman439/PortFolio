export const PROJECTS = [
  {
    title: "Aspira — AI Interview Platform",
    tagline: "Bridging the gap between preparation and performance with LLMs.",
    description: "A sophisticated AI-powered interview simulation platform that leverages LLMs to provide real-time behavioral and technical feedback. Engineered with a microservice architecture to ensure high availability and sub-200ms response latency.",
    stack: ["Next.js", "Node.js", "Redis", "PostgreSQL", "OpenAI", "WebSockets"],
    liveLink: "https://aspira-three.vercel.app",
    githubLink: "https://github.com/naman-arya/aspira-ai",
    slug: "aspira",
    featured: true,
    colorKey: "aspira",
    role: "Lead Engineer",
    duration: "4 Months",
    metrics: [
      { label: "Avg latency", value: "180ms" },
      { label: "Active users", value: "2.5k+" },
    ],
    problem: "Job seekers often struggle with behavioral interviews due to a lack of objective, real-time feedback. Traditional mock interviews are expensive, inaccessible, or lack technical depth.",
    solution: "Aspira provides a low-latency, AI-driven environment where candidates can practice domain-specific questions. We implemented a streaming-first architecture using WebSockets and the OpenAI Realtime API to provide immediate visual and textual feedback on pacing, keywords, and sentiment.",
    architecture: "The system is built on a distributed microservices architecture. We use Redis for session management and rate-limiting to prevent API abuse. Next.js handles the complex state of the interview UI, while a Node.js backend orchestrates the AI pipelines and vector database for context-aware feedback.",
    challenges: "One major challenge was minimizing the latency between the user finishing their answer and the AI providing a structured evaluation. We solved this by implementing an asynchronous processing queue and using server-sent events (SSE) to deliver evaluation results incrementally as they were generated.",
  },
  {
    title: "Flipkart Commerce Hub",
    tagline: "Scalable product discovery and checkout logic for high-traffic scenarios.",
    description: "A high-performance e-commerce engine designed for massive concurrent loads. Implemented a distributed caching layer using Redis and optimized SQL queries, reducing page load times by 40% for the product catalog.",
    stack: ["React", "Go", "MongoDB", "Redis", "Docker", "GCP"],
    liveLink: "https://flipkart-gold-six.vercel.app",
    githubLink: "https://github.com/naman-arya/flipkart-clone",
    slug: "flipkart",
    featured: false,
    colorKey: "flipkart",
    role: "Backend Engineer",
    duration: "3 Months",
    metrics: [
      { label: "Throughput", value: "10k rps" },
      { label: "API Speedup", value: "40%" },
    ],
    problem: "Legacy commerce engines often bottleneck during flash sales due to synchronous database lookups and inefficient cache invalidation strategies, leading to high p99 latencies.",
    solution: "I rebuilt the core product catalog and cart logic using Go for high concurrency. By implementing a multi-layered caching strategy (L1 in-memory, L2 Redis), we drastically reduced the load on the primary MongoDB instance.",
    architecture: "The architecture follows a clean hexagonal design pattern in Go to ensure testability and isolation of business logic. We used Docker for consistent development environments and deployed across multiple GCP regions with a global load balancer.",
    challenges: "Maintaining inventory consistency during high-velocity checkout was the primary challenge. We implemented a 'reserve-and-confirm' pattern using Redis atomic operations to ensure that we never oversell stock while keeping the UI responsive.",
    engineeringDepth: "Optimized the SQL queries for the analytics dashboard by 60% through proper indexing and leveraging materialized views for time-series data aggregation.",
  }
];

export const getProjectBySlug = (slug) => PROJECTS.find(p => p.slug === slug);
