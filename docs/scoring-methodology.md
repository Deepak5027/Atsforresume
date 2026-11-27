# ResumeIQ Scoring Methodology & Rubric Specification

*Public & Internal Standard for Explainable Resume Evaluation*  
*Target Brand: ResumeIQ*

---

## 1. Guiding Principles & Honesty Mandate

1. **No Fake "100% Guaranteed Selection"**: ATS algorithms do not possess a single universal standard; hiring managers filter, sort, and review according to internal criteria.
2. **Two Distinct Scores**:
   - **ATS Compatibility Score (0 - 100)**: Evaluates technical parseability, format compliance, layout risks, contact detection, date consistency, and bullet quality independent of any job description.
   - **Job Match Score (0 - 100)**: Evaluates alignment between the candidate's resume and a specific Job Description or target role profile.
3. **Shortlist Probability Band**: Rather than false promises, the outcome is represented as:
   - **High Probability (85 - 100)**: Strong qualification alignment, low parsing risk, high keyword presence.
   - **Medium Probability (65 - 84)**: Good core alignment, some gaps in secondary skills or minor layout warnings.
   - **Low Probability (< 65)**: Significant skill/experience gaps or critical layout parsing blockers.
4. **Bias Guardrail**: Candidate name, gender, age, photo, marital status, nationality, and ethnicity are strictly excluded from all scoring computations.

---

## 2. ATS Compatibility Score (0 - 100)

The ATS Compatibility Score tests whether your resume can be accurately parsed and converted into database records by standard ATS software (Workday, Taleo, Greenhouse, iCIMS, Lever).

### 2.1 Score Weight Distribution

| Component | Weight | Max Pts | Description |
| :--- | :---: | :---: | :--- |
| **File & Parseability** | 20% | 20 | Text layer extractability, scanned PDF detection, file size, encoding |
| **Layout & Structure Safety** | 25% | 25 | Absence of tables, multi-column blocks, text boxes, graphics, headers/footers |
| **Section Heading Detection** | 15% | 15 | Standard recognizable headers (Experience, Education, Skills, etc.) |
| **Contact Information** | 15% | 15 | Email, valid phone number, location, LinkedIn link detected in body |
| **Date & Chronology Consistency**| 10% | 10 | Recognized date formats (`MM/YYYY` or `Month YYYY`), chronologic flow |
| **Bullet Point Quality & Metrics**| 15% | 15 | Action verbs, quantifiable achievements, length balance, no walls of text |
| **Total** | **100%** | **100** | |

### 2.2 Deductions & Penalty Matrix

- **Critical Issues (-15 to -25 pts each)**:
  - Scanned image PDF with no extractable text layer (-25)
  - Severe multi-column interleaving detected (-15)
  - Missing contact email or unparseable contact info (-15)
  - Missing Experience or Education sections (-15)
- **Warnings (-5 to -10 pts each)**:
  - Dates in non-standard formats (e.g. text only "Spring 2021") (-5)
  - Tables or text boxes detected in layout (-8)
  - Bullet points with no metrics/numbers (-5)
  - Excessive document length (> 2 pages for < 5 yrs experience) (-5)
  - Skills hidden in graphical star ratings or progress bars (-8)
- **Tips / Enhancements (-1 to -3 pts each)**:
  - Passive voice or weak action verbs ("Responsible for...") (-2)
  - LinkedIn profile URL missing (-2)
  - Vague location without city/country (-2)

---

## 3. Job Match Score (0 - 100)

The Job Match Score quantifies how closely a candidate's credentials match a specific job description across 7 distinct dimensions.

### 3.1 Dimension Weights

| Dimension | Weight | Max Pts | Evaluation Method |
| :--- | :---: | :---: | :--- |
| **Hard & Technical Skills** | 35% | 35 | Match of required vs nice-to-have technical competencies (taxonomies + exact) |
| **Experience Level & Years** | 20% | 20 | Years of relevant experience vs requested seniority (Junior, Mid, Senior, Lead) |
| **Job Title & Role Alignment** | 15% | 15 | Direct title or closely related equivalent in recent work history |
| **Soft Skills & Methodologies** | 10% | 10 | Agile, communication, leadership, problem-solving, stakeholder management |
| **Education & Certifications** | 10% | 10 | Degree requirements (BS/MS) and mandatory or preferred credentials |
| **Impact & Quantifiable Metrics** | 10% | 10 | Presence of KPIs, percentages, revenue, time savings relevant to JD objectives |
| **Total** | **100%** | **100** | |

### 3.2 Multi-Tier Skill Matching Mechanics

1. **Tier 1: Exact Match (1.0x Weight)**
   - E.g. "Kubernetes" in JD $\leftrightarrow$ "Kubernetes" in Resume.
2. **Tier 2: Normalized Synonym Match (0.95x Weight)**
   - E.g. "PostgreSQL" in JD $\leftrightarrow$ "Postgres" in Resume; "React.js" $\leftrightarrow$ "React".
3. **Tier 3: Semantic & Taxonomy Relationship (0.75x Weight)**
   - E.g. "Cloud Infrastructure" in JD $\leftrightarrow$ "AWS, Terraform, Docker" in Resume.
   - Evaluated using vector similarity and domain taxonomy trees (O*NET / ESCO).
4. **Missing Skills Categorization**:
   - **Required Skills**: Listed in JD under "Requirements", "Must have", or repeated $> 3$ times. Weighted at 70% of skill score.
   - **Preferred Skills**: Listed under "Bonus", "Nice to have", or "Preferred". Weighted at 30% of skill score.

### 3.3 Anti-Stuffing Guard
If a single keyword appears $> 8$ times or accounts for $> 3\%$ of total document words, an **Over-optimization Warning** is issued, and score inflation is capped to prevent unnatural gaming of the system.

---

## 4. Recruiter 6-Second Glance Simulation

Human recruiters scan resumes in approximately 6 seconds before deciding whether to read further. Our simulation analyzes:
1. **Top Third Impact**: Is current title, headline, and top summary immediately compelling?
2. **First 2 Bullets per Role**: Do they lead with strong verbs and measurable outcomes?
3. **Skimmability**: Are bullets between 1 and 3 lines with consistent spacing?
4. **Key Metric Density**: Are numbers, percentages, or dollar values visible without reading dense blocks?

---

## 5. Structured Output Schema (Zod)

All scoring results are structured and validated via strict Zod schemas before being returned to the frontend. No unstructured text or hallucinations are permitted in the scoring pipeline.
