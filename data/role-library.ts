export interface RoleIntelligence {
  slug: string;
  title: string;
  industry: string;
  description: string;
  seniorityLevels: string[];
  requiredSkills: string[];
  commonKeywords: string[];
  sampleBullets: string[];
  countrySpecificTips: Record<string, string>;
  isFeatured?: boolean;
}

export const ROLE_LIBRARY: RoleIntelligence[] = [
  {
    slug: "senior-full-stack-engineer",
    title: "Senior Full-Stack Software Engineer",
    industry: "Technology & Software",
    description:
      "Designs, develops, and maintains end-to-end cloud applications spanning modern frontend frameworks and scalable backend microservices.",
    seniorityLevels: ["Junior (0-2 yrs)", "Mid-Level (2-5 yrs)", "Senior (5-8 yrs)", "Staff / Principal (8+ yrs)"],
    requiredSkills: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "AWS", "Docker", "REST APIs"],
    commonKeywords: ["Microservices", "CI/CD", "Distributed Systems", "GraphQL", "Redis", "Kafka", "Unit Testing", "Agile/Scrum"],
    sampleBullets: [
      "Architected and deployed a multi-tenant SaaS platform using Next.js, Node.js, and PostgreSQL on AWS ECS, scaling to 2.4M monthly active users.",
      "Reduced p95 API response latency by 44% by implementing Redis caching layers and optimizing database indexing.",
      "Spearheaded migration from a legacy monolithic architecture to Dockerized microservices, decreasing deployment cycle duration from 4 days to 30 minutes.",
      "Mentored 6 software engineers across 3 squads and elevated team unit test coverage from 62% to 91% using Jest and Playwright.",
    ],
    countrySpecificTips: {
      US: "Strictly omit photograph, marital status, and date of birth to comply with EEOC non-discrimination guidelines. Keep to 1 page if under 5 years, max 2 pages.",
      UK: "Bullet points should highlight measurable business value (GBP savings or revenue impact). Education comes after experience unless recently graduated.",
      CA: "Ensure Canadian French / English language requirements are respected if applying in Quebec. Highlight Canadian work authorization status.",
      IN: "Technical stack list should be prominently featured in the top third. Include scale of concurrent users or transaction volume.",
      UAE: "Emphasize enterprise scale, international project coordination, and cloud certifications (AWS/Azure).",
      DE: "Clean chronological Lebenslauf format. Include clear dates (MM/YYYY) and exact technical tools applied per project.",
    },
    isFeatured: true,
  },
  {
    slug: "product-manager",
    title: "Product Manager (SaaS & B2B)",
    industry: "Product Management",
    description:
      "Leads cross-functional product discovery, roadmap prioritization, and execution to deliver measurable customer value and business growth.",
    seniorityLevels: ["Associate PM", "Product Manager", "Senior PM", "Lead / Group PM", "Director of Product"],
    requiredSkills: ["Product Strategy", "Roadmapping", "User Research", "A/B Testing", "Agile/Scrum", "Data Analytics", "SQL", "Stakeholder Management"],
    commonKeywords: ["OKRs", "Product-Led Growth", "CAC/LTV", "Churn Reduction", "Customer Journey", "Figma", "Jira", "PRD Writing"],
    sampleBullets: [
      "Defined and executed product roadmap for B2B billing engine, resulting in a \$4.2M ARR expansion across enterprise accounts.",
      "Conducted 45+ qualitative customer discovery interviews and partnered with UX design to reduce onboarding drop-off by 28%.",
      "Prioritized engineering backlog across 2 scrum teams using RICE scoring framework, delivering 94% of roadmap initiatives on schedule.",
      "Designed and launched self-serve checkout experiments that boosted trial-to-paid conversion from 3.8% to 6.2%.",
    ],
    countrySpecificTips: {
      US: "Highlight revenue impact (ARR, GMV), retention rates, and cross-functional leadership.",
      UK: "Mention stakeholder engagement across C-suite and agile ceremonies.",
      CA: "Emphasize product analytics tools (Mixpanel, Amplitude) and data-informed decision frameworks.",
      IN: "Include scale of user base, B2B enterprise tier deals, and rapid iterative releases.",
    },
    isFeatured: true,
  },
  {
    slug: "data-scientist-machine-learning",
    title: "Data Scientist / Machine Learning Engineer",
    industry: "Data Science & AI",
    description:
      "Builds, validates, and deploys predictive statistical models, machine learning pipelines, and deep learning architectures into production.",
    seniorityLevels: ["Junior Data Scientist", "Data Scientist", "Senior ML Engineer", "Lead AI Researcher"],
    requiredSkills: ["Python", "Machine Learning", "SQL", "Pandas", "Scikit-Learn", "PyTorch", "TensorFlow", "Feature Engineering"],
    commonKeywords: ["Deep Learning", "LLMs", "NLP", "MLOps", "Docker", "AWS SageMaker", "A/B Testing", "BigQuery"],
    sampleBullets: [
      "Trained and deployed a gradient-boosted fraud detection model processing 80,000 daily transactions with 99.4% precision and 0.02% false positive rate.",
      "Reduced inference latency by 65% by quantizing PyTorch transformer models and serving via Triton Inference Server.",
      "Engineered automated feature pipelines using Python and SQL on Snowflake, reducing model retraining turnaround from 3 days to 4 hours.",
    ],
    countrySpecificTips: {
      US: "Explicitly link model metrics (AUC, F1, RMSE) to concrete business ROI and dollar outcomes.",
      UK: "Highlight GDPR and data governance compliance alongside algorithmic accuracy.",
      IN: "Highlight production deployments (MLOps) rather than pure theoretical notebook research.",
    },
    isFeatured: true,
  },
  {
    slug: "devops-cloud-engineer",
    title: "DevOps & Cloud Infrastructure Engineer",
    industry: "Cloud & Infrastructure",
    description:
      "Automates cloud infrastructure provisioning, CI/CD deployment pipelines, system observability, and Kubernetes container orchestration.",
    seniorityLevels: ["DevOps Engineer", "Senior Cloud Engineer", "Site Reliability Engineer (SRE)", "Lead Infrastructure Architect"],
    requiredSkills: ["AWS", "Kubernetes (K8s)", "Docker", "Terraform", "CI/CD", "Linux", "Bash", "Prometheus/Grafana"],
    commonKeywords: ["IaC", "GitOps", "ArgoCD", "Helm", "Security/DevSecOps", "SRE", "SLOs/SLAs", "High Availability"],
    sampleBullets: [
      "Architected multi-region AWS Kubernetes (EKS) infrastructure using Terraform, maintaining 99.99% system availability.",
      "Engineered automated GitHub Actions CI/CD pipelines deploying 60+ microservices daily with zero downtime.",
      "Decreased monthly AWS cloud infrastructure expenditures by \$38,000 through automated spot instance scheduling and rightsizing.",
    ],
    countrySpecificTips: {
      US: "List official cloud certifications (AWS Solution Architect, CKA) in the top third.",
      EU: "Emphasize European data sovereignty and compliance with ISO 27001 / SOC 2.",
    },
    isFeatured: true,
  },
  {
    slug: "digital-marketing-growth-manager",
    title: "Digital Marketing & Growth Manager",
    industry: "Marketing & Growth",
    description:
      "Drives customer acquisition, retention, and performance marketing campaigns across paid search, social, SEO, and email funnels.",
    seniorityLevels: ["Marketing Specialist", "Growth Manager", "Senior Marketing Manager", "Head of Growth"],
    requiredSkills: ["SEO", "Google Ads", "Performance Marketing", "Content Strategy", "Email Marketing", "Google Analytics", "CRO", "HubSpot"],
    commonKeywords: ["ROAS", "CAC", "Paid Social", "Funnel Optimization", "Organic Search", "Copywriting", "Attribution Modeling"],
    sampleBullets: [
      "Scaled paid search (Google Ads & Meta) monthly budget from \$20K to \$120K while maintaining an average 4.8x ROAS.",
      "Grew organic search traffic by 185% in 9 months by executing a programmatic SEO content strategy and backlink acquisition.",
      "Optimized landing page conversion rates from 2.1% to 4.4% through systematic A/B testing of headlines and CTA placements.",
    ],
    countrySpecificTips: {
      US: "Emphasize specific dollar spend managed and exact percentage ROAS improvements.",
      UK: "Mention multichannel attribution modeling and compliance with PECR/GDPR opt-in standards.",
    },
    isFeatured: true,
  },
];
