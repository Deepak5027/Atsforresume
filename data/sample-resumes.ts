export interface DemoProfile {
  id: string;
  roleName: string;
  category: "tech" | "product" | "data" | "risky";
  label: string;
  resumeText: string;
  jobDescription: string;
  targetTitle: string;
}

export const GOOD_ATS_RESUME = `ALEXANDER CHEN
alex.chen@email.com • +1 (555) 382-9104 • San Francisco, CA • linkedin.com/in/alexchen-dev • github.com/alexchen

PROFESSIONAL SUMMARY
Senior Full-Stack Software Engineer with 6+ years of experience architecting cloud-native distributed web applications and high-throughput microservices using React, Next.js, Node.js, TypeScript, and AWS. Proven track record of reducing latency by 45% and leading cross-functional agile teams of 8 engineers.

WORK EXPERIENCE
Senior Full-Stack Engineer | CloudScale Inc. | San Francisco, CA
03/2022 – Present
• Architected and deployed microservices using Next.js, TypeScript, and Node.js on AWS ECS, supporting 2.4M active daily users.
• Decreased database query latency by 42% by migrating critical read-heavy endpoints to PostgreSQL with Redis caching.
• Automated CI/CD deployment pipelines using GitHub Actions and Docker, reducing release cycle time from 4 days to 35 minutes.
• Mentored 5 junior engineers and established automated code linting and unit testing coverage standards above 88%.

Software Engineer | Apex Systems | San Jose, CA
06/2019 – 02/2022
• Developed reactive user interfaces using React, Redux, and Tailwind CSS, increasing page load speed by 35%.
• Integrated GraphQL and RESTful APIs connecting 14 third-party SaaS services with 99.98% uptime.
• Spearheaded migration of legacy monolithic payment services to Stripe, processing $18M in quarterly transactions.
• Collaborated in bi-weekly Agile/Scrum sprints with product managers, UX designers, and QA engineers.

TECHNICAL SKILLS
• Languages: TypeScript, JavaScript, Python, SQL, HTML5, CSS3
• Frontend: React, Next.js, Redux, Tailwind CSS, Webpack
• Backend & Cloud: Node.js, Express, PostgreSQL, Redis, AWS (ECS, S3, RDS), Docker, GraphQL
• Methodologies & Tools: CI/CD, Git, GitHub Actions, Agile/Scrum, Jest, REST APIs

EDUCATION
Bachelor of Science in Computer Science | University of California, Berkeley
08/2015 – 05/2019 | GPA: 3.8/4.0

CERTIFICATIONS
• AWS Certified Solutions Architect – Associate (2023)
`;

export const PRODUCT_MANAGER_RESUME = `SARAH JENKINS
sarah.jenkins@email.com • +1 (555) 492-8172 • New York, NY • linkedin.com/in/sarahjenkins-pm

PROFESSIONAL SUMMARY
Data-driven Senior Product Manager with 7+ years of experience driving B2B SaaS product strategy, discovery, and execution. Scaled ARR from $3M to $18M by launching self-serve onboarding, optimizing checkout funnels, and leading 2 scrum teams using Agile and OKR frameworks.

WORK EXPERIENCE
Senior Product Manager | FinFlow Systems | New York, NY
01/2022 – Present
• Spearheaded product vision and roadmap execution for enterprise billing engine, generating $5.4M incremental ARR in FY2024.
• Conducted 50+ qualitative user interviews and analyzed SQL telemetry in Mixpanel to reduce customer onboarding drop-off by 34%.
• Collaborated closely with engineering and design leads across 2 agile teams to deliver 92% of quarterly sprint commitments on schedule.
• Designed and launched tiered pricing experiments that improved free-to-paid trial conversion from 4.2% to 7.1%.

Product Manager | RetailCloud Technologies | Boston, MA
08/2018 – 12/2021
• Managed core checkout funnel used by 120,000 daily e-commerce shoppers, improving mobile transaction conversion by 22%.
• Defined and prioritized PRDs, user stories, and acceptance criteria in Jira and Figma for 14 cross-functional releases.
• Initiated voice-of-customer surveys and CSAT tracking, boosting product Net Promoter Score (NPS) from +28 to +54.

CORE COMPETENCIES & SKILLS
• Product Strategy: Roadmapping, PRD Writing, OKRs, User Discovery, Customer Journey Mapping, User Research
• Technical & Analytical: SQL, Mixpanel, Amplitude, Google Analytics, A/B Testing, Data Analysis
• Methodologies: Agile/Scrum, Sprint Planning, Feature Prioritization (RICE/Kano), Stakeholder Management

EDUCATION
Bachelor of Science in Business Administration & Information Systems | New York University
09/2014 – 05/2018 | Magna Cum Laude
`;

export const DATA_SCIENTIST_RESUME = `PRIYA PATEL
priya.patel@email.com • +1 (555) 601-3829 • Seattle, WA • linkedin.com/in/priyapatel-data • github.com/priyapatel

PROFESSIONAL SUMMARY
Senior Data Scientist & Machine Learning Practitioner with 5+ years of experience developing predictive statistical models and deep learning pipelines in Python, PyTorch, and SQL. Deployed gradient-boosted models processing 120K daily predictions with 99.2% precision on AWS SageMaker.

WORK EXPERIENCE
Senior Data Scientist | Helix Analytics | Seattle, WA
04/2022 – Present
• Engineered and deployed end-to-end churn prediction model in Python using XGBoost and PyTorch, retaining $3.8M in enterprise client accounts.
• Reduced model inference latency by 58% by containerizing scoring pipelines with Docker and serving through Triton on AWS.
• Built automated feature engineering pipelines in SQL on Snowflake, reducing weekly dataset preparation time from 16 hours to 45 minutes.
• Partnered with executive leadership to translate predictive risk scores into operational retention workflows.

Data Scientist | Visionary Labs | San Francisco, CA
07/2019 – 03/2022
• Developed NLP customer sentiment classification model using Hugging Face transformers, achieving 94% accuracy across 6 languages.
• Designed randomized A/B experimentation frameworks for product recommendation engine, driving an 18% lift in average basket value.
• Authored reproducible analytical pipelines with Pandas, NumPy, and Scikit-Learn with automated unit testing.

TECHNICAL SKILLS
• Programming & ML: Python, SQL, R, PyTorch, TensorFlow, Scikit-Learn, Pandas, NumPy, XGBoost
• Cloud & MLOps: AWS (SageMaker, S3, EC2), Docker, MLflow, Snowflake, Git, CI/CD
• Statistical Methods: Hypothesis Testing, A/B Testing, Regression, Classification, Time Series

EDUCATION
Master of Science in Data Science | University of Washington
09/2017 – 06/2019
`;

export const PROBLEMATIC_RESUME = `JOHN DOE
Passionate worker looking for an exciting position in tech where I can grow and learn new things.

WHERE I'VE BEEN:
Tech Corp - Worker (2020 to Now)
Responsible for helping out with various code projects. Worked on the website and helped fix bugs when needed. Attended meetings every day.

Old Company (2018 - 2020)
Did tasks for the manager. Helped customers with issues.

MY TOOLBELT:
Computers, Coding, Friendly, Hardworking, Fast learner, Microsoft Word
`;

export const SAMPLE_JOB_DESCRIPTION = `Senior Full-Stack Software Engineer
Company: InnovateX Labs
Location: San Francisco, CA (Hybrid)

About the Role:
We are seeking a Senior Full-Stack Engineer to lead the design and implementation of our next-generation enterprise platform. You will build highly scalable user interfaces and resilient backend microservices.

What You'll Do:
• Architect, build, and maintain mission-critical web applications using React, Next.js, and TypeScript.
• Design robust backend services and APIs using Node.js, PostgreSQL, and Redis.
• Deploy scalable containerized services on AWS using Docker and Kubernetes.
• Drive engineering excellence through code reviews, mentorship, and automated CI/CD pipelines.
• Collaborate cross-functionally with product managers and designers in an agile environment.

Requirements:
• 5+ years of software engineering experience in full-stack development.
• Strong proficiency in TypeScript, React, Next.js, and Node.js.
• Hands-on experience with relational databases (PostgreSQL) and caching layers (Redis).
• Experience building and deploying on cloud infrastructure, preferably AWS.
• Solid understanding of CI/CD practices and containerization (Docker).
• Bachelor's degree in Computer Science or equivalent practical experience.

Nice to Have (Bonus):
• Experience with Kubernetes (K8s) or Terraform.
• Experience with GraphQL APIs.
• Prior experience in high-growth SaaS startup environments.
`;

export const PRODUCT_MANAGER_JD = `Senior Product Manager (B2B SaaS)
Company: Stripe Partners
Location: New York, NY

Requirements:
• 5+ years of product management experience in B2B or fintech SaaS.
• Proven track record launching products that drive measurable ARR expansion.
• Strong fluency in product analytics, SQL, Mixpanel, and data-informed discovery.
• Experience collaborating with agile engineering teams and defining clear PRDs.
• Bachelor's degree or equivalent practical experience.
`;

export const DATA_SCIENTIST_JD = `Senior Data Scientist / ML Engineer
Company: Scale AI Dynamics
Location: Seattle, WA

Requirements:
• 4+ years of industry experience deploying machine learning models to production.
• Deep expertise in Python, SQL, PyTorch or TensorFlow, and Scikit-Learn.
• Hands-on experience building MLOps feature pipelines on cloud infrastructure (AWS).
• Proven background in A/B experimentation and statistical modeling.
• Master's degree in Computer Science, Data Science, or related quantitative field.
`;

export const DEMO_PRESETS: DemoProfile[] = [
  {
    id: "software-engineer",
    roleName: "Senior Full-Stack Software Engineer",
    category: "tech",
    label: "Full-Stack Dev (High ATS: 95%)",
    resumeText: GOOD_ATS_RESUME,
    jobDescription: SAMPLE_JOB_DESCRIPTION,
    targetTitle: "Senior Full-Stack Software Engineer",
  },
  {
    id: "product-manager",
    roleName: "Senior Product Manager",
    category: "product",
    label: "Product Manager (High ATS: 92%)",
    resumeText: PRODUCT_MANAGER_RESUME,
    jobDescription: PRODUCT_MANAGER_JD,
    targetTitle: "Senior Product Manager (B2B SaaS)",
  },
  {
    id: "data-scientist",
    roleName: "Senior Data Scientist",
    category: "data",
    label: "Data Scientist / ML (High ATS: 90%)",
    resumeText: DATA_SCIENTIST_RESUME,
    jobDescription: DATA_SCIENTIST_JD,
    targetTitle: "Senior Data Scientist / ML Engineer",
  },
  {
    id: "problematic-resume",
    roleName: "Unformatted / At-Risk Resume",
    category: "risky",
    label: "At-Risk Resume (Low ATS: 62% - Shows Issues)",
    resumeText: PROBLEMATIC_RESUME,
    jobDescription: SAMPLE_JOB_DESCRIPTION,
    targetTitle: "Software Developer",
  },
];
