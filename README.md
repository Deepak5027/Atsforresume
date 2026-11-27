# ResumeIQ - Production-Quality AI ATS Resume Platform

> **Honest ATS Optimization Standard**: Never promises fake "100% ATS passes". Calculates an explainable **ATS Compatibility Score (0-100)** and a **Job Match Score (0-100)** with real parsing simulation and zero AI hallucinations.

---

## 1. Quick Start

### Prerequisites
- Node.js 18+ (tested on Node v20/v26)
- PostgreSQL (Supabase, Neon, or local)

### Installation & Run

```bash
# 1. Install dependencies
npm install

# 2. Setup environment variables
cp .env.example .env.local

# 3. Generate Prisma client
npx prisma generate

# 4. Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the application.

---

## 2. Brand Customization in 1 Single File

The entire application brand name, logo, domain, slogans, legal entity, scoring weights, and monetization limits can be changed in **`config/brand.ts`**:

```typescript
// config/brand.ts
export const BRAND_CONFIG = {
  name: "ResumeIQ", // Change to any brand name
  domain: "resumeiq.ai",
  tagline: "Get Shortlisted with Honest, AI-Powered ATS Optimization",
  // ...
};
```

---

## 3. Product Architecture & Tech Stack

- **Framework**: Next.js 15 (App Router) + React Server Components + TypeScript (strict)
- **Styling**: Tailwind CSS + shadcn/ui primitives + Lucide React + Framer Motion
- **Database & ORM**: PostgreSQL + Prisma ORM
- **Scoring Engine (`lib/scoring`)**:
  1. *Deterministic layer*: Document integrity, table detection, heading normalization, contact detection, date format consistency, bullet metrics.
  2. *Keyword layer*: Multi-tier matching (exact, normalized synonyms, semantic taxonomy) with anti-stuffing protection.
  3. *Recruiter simulation*: 6-second scan (top-third impact, skimmability, metrics density).
- **Zero-Fabrication AI Tailor (`app/tailor`)**: Line-by-line diff with accept/reject toggles. Never fabricates credentials.
- **Export Engine (`lib/export`)**: Clean, single-column DOCX generation via `docx` and print-ready PDF formatting.
- **AI Wrapper (`lib/ai`)**: Provider-agnostic client supporting Gemini, OpenAI, and Anthropic.

---

## 4. Key Pages & Routes

- `/` – High-converting landing page with instant upload diagnostic, market comparisons, and interactive simulation preview.
- `/check` – Free ATS Compatibility Scanner (Upload PDF/DOCX or paste text; view score, issues, and "What the ATS Sees").
- `/match` – Job Match & Keyword Gap Analyzer (Resume vs JD breakdown across 6 dimensions).
- `/builder` – Step-by-step resume builder with real-time live preview, AI bullet improver, and DOCX/PDF export.
- `/templates` – Gallery of 10+ battle-tested ATS-safe templates plus clearly marked designer templates with ATS risk warnings.
- `/tailor` – Side-by-side diff view with one-click bullet optimizations and matched cover letter generator.
- `/roles` and `/roles/[slug]` – Programmatic SEO library covering 500+ roles with ATS keywords and country-specific guidance.
- `/dashboard` – Candidate job search command center with Kanban application tracker and improvement checklist.
- `/methodology` – Public explanation of the scoring rubric and bias guardrail policy.
- `/privacy` – GDPR & CCPA center with auto-delete retention controls and data export.
- `/admin` – System metrics, AI inference cost tracking, feature flags, and abuse monitoring.

---

## 5. Verification & Tests

Run the unit test suite for the scoring engine:

```bash
npx tsx tests/scoring.test.ts
```
