# ResumeIQ Production Deployment & Real User Operations Guide

This guide explains how to deploy **ResumeIQ** to production on **Vercel** (or any Node.js host) and configure real-time user accounts, persistent PostgreSQL database, AI model providers, and payments.

---

## 1. Quick Deploy to Vercel (Recommended)

### Method A: Deploy via GitHub (1-Click CI/CD)
1. Initialize git (if not already done) and push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: complete production-ready ResumeIQ platform"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/resumeiq.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your `resumeiq` repository.
4. Next.js preset will be automatically detected with `vercel.json`.
5. Under **Environment Variables**, add the variables detailed in Section 2 below.
6. Click **Deploy**.

### Method B: Deploy via Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## 2. Environment Variables Configuration

Copy `.env.example` to your production host environment variables:

| Variable | Description | Example / Source |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_APP_URL` | Your public domain | `https://resumeiq.ai` or `https://your-app.vercel.app` |
| `DATABASE_URL` | PostgreSQL connection string | Neon, Supabase, AWS RDS, or Railway |
| `GEMINI_API_KEY` | Google Gemini Flash / Pro API key | Get from [Google AI Studio](https://aistudio.google.com/) |
| `OPENAI_API_KEY` | OpenAI API key (optional fallback) | Get from [platform.openai.com](https://platform.openai.com/) |
| `STRIPE_SECRET_KEY` | Stripe live secret key | From Stripe Dashboard |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | From Stripe Dashboard |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret | `whsec_...` |
| `RAZORPAY_KEY_ID` | Razorpay Key ID (India payments) | Optional |
| `RAZORPAY_KEY_SECRET` | Razorpay Secret | Optional |
| `NEXTAUTH_SECRET` | 32-character random string | Generate with `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Application root URL | Same as `NEXT_PUBLIC_APP_URL` |

---

## 3. Database Initialization (Prisma + PostgreSQL)

ResumeIQ uses Prisma with PostgreSQL (Supabase, Neon, or Railway):

```bash
# Push Prisma schema to your remote database:
npx prisma db push

# Generate client:
npx prisma generate
```

---

## 4. Real Demos Included Out-of-the-Box

The platform includes four complete, production-grade demo profiles that real members and prospective clients can test instantly with zero upload required:

1. **Senior Full-Stack Engineer**: High-scoring ATS resume (Score: 100) vs full-stack job description.
2. **Senior Product Manager**: B2B SaaS PM profile (Score: 92) vs enterprise product management job description.
3. **Data Scientist & ML Engineer**: AI/ML statistical profile (Score: 90) vs Scale AI machine learning job description.
4. **At-Risk / Problematic Resume**: Low ATS score (Score: 62) showcasing table detection warnings, missing email warnings, and lack of metrics.

---

## 5. Rebranding in 1 Single File

To rebrand to your startup's permanent name:
Edit [`config/brand.ts`](../config/brand.ts):
- Change `name`
- Change `tagline`
- Change `domain`
- Change `supportEmail`
- Change `pricing`
All UI labels, badges, headers, footers, metadata, and legal terms will update instantly across the entire application.
