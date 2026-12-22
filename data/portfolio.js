/**
 * ============================================================================
 * PORTFOLIO DATA — OMKAR ASHTEKAR (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Edit this file anytime to update your details, links, portrait photo,
 * project demo video, skills, certifications, or blog posts.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Omkar Ashtekar",
    shortName: "Omkar",
    brand: "Omkar Ashtekar",
    role: "Backend-Focused Full-Stack Developer",
    location: "Pune, India",
    availability: "Available for Work",
    headline: "Hi, I'm Omkar Ashtekar.",
    roleLine: "Backend-Focused Full-Stack Developer & Problem Solver",
    subheadline:
      "I build scalable, resilient backend systems and clean full-stack web apps — from Go microservices and PostgreSQL search to modern APIs and cloud-native products.",
    // To add your personal portrait (blends straight into the background — transparent PNG works best!):
    // 1. Place your image at assets/profile.png (or .jpg)
    // 2. Set portraitUrl below to "assets/profile.png"
    portraitUrl: "assets/profile.png",
    email: "odashtekar@gmail.com",
    // Optional: paste a Formspree or Web3Forms endpoint here for silent in-page form submission.
    // Example: "https://formspree.io/f/your-id"
    // When left blank, submitting the form validates inputs and opens a pre-filled email draft.
    formEndpoint: "",
    socials: [
      { id: "github", label: "GitHub", url: "https://github.com/OmkarAshtekar", handle: "github.com/OmkarAshtekar" },
      { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/omkarashtekar/", handle: "linkedin.com/in/omkarashtekar" },
      { id: "x", label: "X / Twitter", url: "https://x.com/omkar_ashtekar_", handle: "@omkar_ashtekar_" },
      { id: "email", label: "Email", url: "mailto:odashtekar@gmail.com", handle: "odashtekar@gmail.com" }
    ]
  },

  // Organizations & teams strip below the hero
  organizationsStrip: [
    { name: "Capgemini Ltd.", tag: "Employer" },
    { name: "GE Aerospace", tag: "Enterprise Client" },
    { name: "Internal GenAI Tooling", tag: "Python / FastAPI" }
  ],

  // Work experience — grouped by company with clear role progression
  experience: [
    {
      company: "Capgemini Ltd.",
      location: "Pune, India",
      period: "Jan 2023 — Present",
      roles: [
        {
          role: "Senior Software Developer",
          period: "Nov 2023 — Present",
          type: "Full-time · GE Aerospace",
          summary:
            "Backend development and ownership on a modern Go microservices platform powering fleet management for GE Aerospace during migration from the legacy IFS system.",
          highlights: [
            "Played a key role in architecting scalable, optimized Go microservices and RESTful APIs with clean code practices and thorough unit and integration testing.",
            "Worked with goroutines and channels for concurrent request handling, leveraging interfaces and structs within the existing service design.",
            "Containerized services with Docker and supported AWS deployments with hands-on exposure to AWS services.",
            "Collaborated closely with product and QA teams to translate business requirements into reliable backend logic and hit performance benchmarks replacing legacy IFS workflows."
          ],
          stack: ["Go (Golang)", "Go-kit", "PostgreSQL", "Microservices", "REST APIs", "Goroutines & Channels", "Docker", "AWS"]
        },
        {
          role: "Software Developer",
          period: "Aug 2023 — Oct 2023",
          type: "Full-time · GenAI Project",
          summary:
            "Worked with Capgemini's internal GenAI development team on InsightX: GenAI Marketplace before transitioning to GE Aerospace's fleet management modernization.",
          highlights: [
            "Contributed to the development of a Generative AI solution for InsightX: GenAI Marketplace as part of Capgemini's internal development team using Python, FastAPI, and MongoDB.",
            "Developed GenAI tools such as RFP, PromptHub, and Chat with Data for InsightX: GenAI Marketplace.",
            "Joined GE Aerospace's fleet management initiative to develop Go-based microservices and RESTful APIs replacing the legacy IFS Asset Management system."
          ],
          stack: ["Python", "FastAPI", "MongoDB", "GenAI", "Go (Golang)", "REST APIs"]
        },
        {
          role: "Software Developer Intern",
          period: "Jan 2023 — Jun 2023",
          type: "Internship · Java Full Stack",
          summary:
            "End-to-end engineering internship focused on building tested microservices and full-stack web features.",
          highlights: [
            "Developed a Course Management System using Java Full Stack — Spring Boot microservices and REST APIs paired with an Angular frontend.",
            "Strengthened system reliability through strategic unit testing with JUnit5, focusing on clean code quality and maintainability."
          ],
          stack: ["Java", "Spring Boot", "Angular", "REST APIs", "JUnit5"]
        }
      ]
    }
  ],

  // Certifications only
  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      status: "Active Credential",
      period: "Sep 2023 — Sep 2029"
    }
  ],

  // Skills — placed right after Experience; expanded with resume + DocPulse stack
  skillGroups: [
    {
      category: "Languages",
      hint: "Daily drivers & systems",
      skills: [
        { name: "Go (Golang)", level: "Core" },
        { name: "Python", level: "Core" },
        { name: "SQL", level: "Core" },
        { name: "Java", level: "Working" },
        { name: "TypeScript", level: "Exploring" },
        { name: "Bash", level: "Working" }
      ]
    },
    {
      category: "Core Go & Concurrency",
      hint: "Runtime patterns & design",
      skills: [
        { name: "Goroutines", level: "Core" },
        { name: "Channels", level: "Core" },
        { name: "Interfaces & Structs", level: "Core" },
        { name: "Slices & Maps", level: "Core" },
        { name: "context.Context", level: "Core" },
        { name: "errgroup", level: "Working" }
      ]
    },
    {
      category: "Frameworks & APIs",
      hint: "Services, REST & streaming",
      skills: [
        { name: "Go-kit (Gokit)", level: "Core" },
        { name: "Gin-gonic", level: "Core" },
        { name: "chi / net/http", level: "Core" },
        { name: "FastAPI", level: "Core" },
        { name: "Spring Boot", level: "Working" },
        { name: "Server-Sent Events (SSE)", level: "Working" },
        { name: "OpenAPI / REST", level: "Core" }
      ]
    },
    {
      category: "Databases & Search",
      hint: "Storage, queues & hybrid search",
      skills: [
        { name: "PostgreSQL", level: "Core" },
        { name: "SQLX", level: "Core" },
        { name: "pgx/v5 & sqlc", level: "Working" },
        { name: "MongoDB", level: "Working" },
        { name: "pgvector (HNSW)", level: "Exploring" },
        { name: "tsvector / RRF Search", level: "Exploring" },
        { name: "Redis", level: "Working" }
      ]
    },
    {
      category: "Cloud & DevOps",
      hint: "Containers & AWS deployments",
      skills: [
        { name: "Docker & Compose", level: "Core" },
        { name: "AWS (ECS, ECR, EC2)", level: "Core" },
        { name: "AWS (ALB, RDS, CloudWatch)", level: "Core" },
        { name: "Git (GitHub, GitLab)", level: "Core" },
        { name: "Cloudflare R2 & DNS", level: "Exploring" },
        { name: "Nginx / Caddy", level: "Working" },
        { name: "Linux", level: "Core" }
      ]
    },
    {
      category: "Testing & Observability",
      hint: "Quality & production visibility",
      skills: [
        { name: "Unit & Integration Testing", level: "Core" },
        { name: "JUnit5", level: "Working" },
        { name: "Structured Logging (slog)", level: "Core" },
        { name: "k6 Load Testing", level: "Exploring" },
        { name: "Prometheus & Grafana", level: "Working" },
        { name: "Row-Level Security (RLS)", level: "Exploring" }
      ]
    }
  ],

  // Personal Projects — toggle each project with:
  //   status: "visible"      → live project card (Explore, Source, hover video)
  //   status: "coming-soon"  → dimmed preview + Coming Soon badge & disabled actions
  //
  // To enable hover-to-play video later:
  // 1. Place your MP4/WebM recording at assets/docpulse-demo.mp4
  // 2. Set videoUrl below to "assets/docpulse-demo.mp4"
  projects: [
    {
      id: "docpulse",
      status: "coming-soon", // change to "coming-soon" anytime
      badge: "FEATURED PROJECT",
      title: "DocPulse",
      tagline: "MPSC & UPSC PYQ-First Assessment Engine",
      category: "Go · AI · Search",
      year: "2026",
      featured: true,
      description:
        "Unlike generic PDF-to-quiz AI wrappers, DocPulse prioritizes a pre-indexed Previous Year Questions (PYQ) knowledge base. Upload study notes PDFs and it runs hybrid vector + keyword search to surface real past exam questions first—then uses those PYQs as few-shot examples to generate commission-style statement and pair-matching MCQs with source page citations.",
      imageUrl: "assets/docpulse-preview.jpg",
      videoUrl: "",
      stack: [
        "Go (Golang)",
        "PostgreSQL",
        "pgvector",
        "tsvector (RRF)",
        "sqlc",
        "pgx/v5",
        "SKIP LOCKED",
        "RLS",
        "SSE",
        "PyMuPDF",
        "Gemini / OpenAI",
        "Next.js",
        "Cloudflare R2",
        "Docker",
        "k6"
      ],
      githubUrl: "https://github.com/yourusername/docpulse",
      liveUrl: "",
      architectureFlow: [
        "PDF Upload (R2)",
        "Go API + Job Queue (SKIP LOCKED)",
        "Chunking + Embeddings (PyMuPDF)",
        "Hybrid RRF Search (pgvector + tsvector)",
        "Few-Shot AI MCQs + Citations",
        "Live SSE + CBT Exam UI"
      ],
      caseStudy: {
        problem:
          "Generic PDF-to-quiz wrappers generate shallow trivia detached from actual UPSC/MPSC exam patterns and often hallucinate or miss exact keywords like Constitution article numbers and Act years.",
        approach:
          "Built a lean Go + PostgreSQL architecture that indexes 5–15 years of PYQs with both semantic vector embeddings (pgvector HNSW) and full-text search (tsvector GIN). Uploaded PDFs are processed asynchronously via a fault-tolerant `FOR UPDATE SKIP LOCKED` worker pool streaming live progress over Server-Sent Events (SSE).",
        decisions: [
          "Reciprocal Rank Fusion (RRF) combines semantic vector similarity with exact keyword matching — enforcing a strict cosine cutoff (≥ 0.72) to prevent irrelevant PYQ matches.",
          "PostgreSQL Row-Level Security (RLS) isolates user notes and generated exams per tenant while keeping `pyq_bank` globally readable.",
          "Handles bilingual Marathi/Devanagari + English MPSC PDFs via a lightweight Python PyMuPDF sidecar for clean text extraction.",
          "Strict JSON Schema enforcement attaches exact source PDF page citations to every generated MCQ and tracks prompt/completion token costs per user.",
          "Split-screen Next.js review mode + timed CBT exam interface with authentic negative marking (UPSC: +2 / -0.66, MPSC: +2 / -0.50)."
        ],
        outcome:
          "Engineered as a six-module production architecture targeting `docpulse.omkarashtekar.com`, with k6 p95/p99 load-testing benchmarks and structured `slog` observability built into the deployment plan."
      }
    }
  ],

  // Engineering Blogs & Articles — card grid with cover images & overlaid tags
  blogPosts: [
    {
      id: "idempotency-keys-in-practice",
      title: "Designing Idempotent APIs in Go That Survive Retries",
      tags: ["GOLANG", "APIS"],
      category: "Golang",
      date: "Dec 2026",
      readTime: "6 min read",
      status: "Published",
      imageUrl: "assets/blog-idempotency.jpg",
      summary:
        "How idempotency keys, request fingerprinting, and atomic transactions prevent duplicate writes when networks flake out and clients retry.",
      blocks: [
        {
          type: "p",
          text: "Networks fail silently. A client sends a POST request, your service commits the change, and the connection drops before the 200 OK reaches the caller. Naturally, the client retries. Without idempotency, you just executed the operation twice."
        },
        { type: "h2", text: "The Core Pattern" },
        {
          type: "p",
          text: "Ask clients to send a unique `Idempotency-Key` header (usually a UUIDv4) per logical operation. Claim that key inside the exact same PostgreSQL transaction as the state mutation."
        },
        {
          type: "code",
          lang: "sql",
          code: "CREATE TABLE idempotency_keys (\n  key           TEXT NOT NULL,\n  tenant_id     UUID NOT NULL,\n  request_hash  TEXT NOT NULL,\n  status_code   INT,\n  response_body JSONB,\n  created_at    TIMESTAMPTZ DEFAULT now(),\n  PRIMARY KEY (tenant_id, key)\n);"
        },
        { type: "h2", text: "Three Edge Cases Worth Handling" },
        {
          type: "list",
          items: [
            "Payload mismatch: store a SHA-256 hash of the request body. If the same key arrives with a different payload, reject with 409 Conflict.",
            "In-flight duplicates: if two retries arrive simultaneously, return 425 or hold the lock briefly until the first commits.",
            "Cleanup: expire completed keys after 24–72 hours via partitioned tables or scheduled batch deletes."
          ]
        },
        {
          type: "callout",
          text: "Rule of thumb: Never rely on a separate check-then-act cache call outside your DB transaction for critical writes — anchor uniqueness in your system of record."
        }
      ]
    },
    {
      id: "postgres-hybrid-search",
      title: "Hybrid Search in PostgreSQL: pgvector + tsvector with RRF",
      tags: ["POSTGRESQL", "SEARCH"],
      category: "PostgreSQL",
      date: "Nov 2026",
      readTime: "7 min read",
      status: "Published",
      imageUrl: "assets/blog-postgres.jpg",
      summary:
        "Why vector search alone misses exact terms like Article numbers and Act years — and how Reciprocal Rank Fusion merges semantic and keyword results in SQL.",
      blocks: [
        {
          type: "p",
          text: "Semantic embeddings are great at capturing meaning, yet surprisingly bad at exact identifiers. In exam prep tools like DocPulse, searching for 'Article 32' or '1935 Act' demands exact lexical matching alongside semantic similarity."
        },
        { type: "h2", text: "Combining Two Ranked Lists with RRF" },
        {
          type: "p",
          text: "Reciprocal Rank Fusion (RRF) merges results from `pgvector` (cosine distance over an HNSW index) and `tsvector` (GIN full-text index) using rank position instead of incompatible raw scores."
        },
        {
          type: "code",
          lang: "sql",
          code: "WITH semantic AS (\n  SELECT id, ROW_NUMBER() OVER (ORDER BY embedding <=> $1) AS rnk\n  FROM pyq_bank\n  ORDER BY embedding <=> $1 LIMIT 20\n),\nkeyword AS (\n  SELECT id, ROW_NUMBER() OVER (ORDER BY ts_rank(tsv, plainto_tsquery($2)) DESC) AS rnk\n  FROM pyq_bank\n  WHERE tsv @@ plainto_tsquery($2)\n  LIMIT 20\n)\nSELECT COALESCE(s.id, k.id) AS id,\n       COALESCE(1.0 / (60 + s.rnk), 0) + COALESCE(1.0 / (60 + k.rnk), 0) AS score\nFROM semantic s FULL OUTER JOIN keyword k ON s.id = k.id\nORDER BY score DESC LIMIT 10;"
        },
        {
          type: "callout",
          text: "Always pair hybrid search with a strict similarity cutoff so the app honestly says 'No exact PYQs found' instead of surfacing weak matches."
        }
      ]
    },
    {
      id: "docker-aws-go-microservices",
      title: "Shipping Reliable Go Microservices on Docker & AWS",
      tags: ["AWS", "DOCKER"],
      category: "Cloud & DevOps",
      date: "Upcoming",
      readTime: "Coming soon",
      status: "Upcoming",
      imageUrl: "assets/blog-cloud.jpg",
      summary:
        "Notes from production work: multi-stage Docker builds, graceful shutdown on SIGTERM, ALB health checks, and CloudWatch logging that stays readable."
    }
  ]
};
