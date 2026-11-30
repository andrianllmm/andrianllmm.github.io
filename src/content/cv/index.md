# Andrian Lloyd Maagma's CV

- Phone: +63 998 391 1727
- Email: [maagmaandrian@gmail.com](mailto:maagmaandrian@gmail.com)
- Location: Aklan, Philippines
- Website: [andrianllmm.dev](https://andrianllmm.dev/)
- LinkedIn: [andrian-maagma](https://linkedin.com/in/andrian-maagma)
- GitHub: [andrianllmm](https://github.com/andrianllmm)

# Summary

Computer Science student with industry experience developing AI systems and full-stack applications,
alongside technical leadership across student organizations and award-winning hackathon teams.
Seeking AI/ML engineering roles focused on building production-ready intelligent systems.

# Education

## **University of the Philippines Visayas**

_Iloilo, Philippines_

_Aug 2024 – present_

_BS_ _in_ _Computer Science_

- Cumulative GWA: 1.15/1.00 (President's Lister)

- Relevant Coursework: Software Engineering, Web Programming, Database Systems

# Experience

## **Co-founder**

_Aug 2026 – present_

_[sentimo](https://sentimo.site)_

- Co-founded an accounting startup for Filipino micro businesses, winning Region 6 champion at the Philippine Startup Challenge XI and representing the region at nationals.

- Built a Taglish/English AI assistant that drafts balanced double-entry records from text, receipt photos, and voice notes, posting only after owner confirmation.

- Fine-tuned FunctionGemma 270M with LoRA on 1,120 synthetic Taglish examples into an on-device model that drafts entries offline on budget phones.

## **AI Automation Engineer**

_June 2026 – Aug 2026_

_MorpheLabs_

- Replaced a real estate manual booking form with an AI voice agent and n8n automation, handling conflict checks, calendar sync, and rescheduling for every booking.

- Redesigned an event photo platform's matching pipeline from one-time selfie lookups to persistent face clustering, moving recognition in-house (DeepFace, pgvector) for 1,000+ attendees.

## **Backend AI Engineer**

_June 2026 – Aug 2026_

_FlyRank AI_

- Built a usage metering and billing engine with idempotent event recording and Stripe webhook sync, eliminating duplicate charges under request retries.

- Engineered a hybrid retrieval-augmented answer pipeline combining keyword and semantic search with source grounding and citations, validated against a labeled evaluation set to catch unsupported claims.

# Projects

## **[MIGO](https://github.com/sleeping-angels/migo)**

_Mar 2026 – present_

Incident intake system for MDRRMO Miagao that turns resident Messenger reports into structured incidents with LLM-assisted parsing and human validation.

- Architected human-in-the-loop LLM intake that structures multilingual disaster reports using per-field confidence gating, with a deterministic fallback so 100% of reports reach responders even when the model fails.

- Led a 5-person team through two-week Agile sprints with sprint reviews, organizing 40+ user stories into epics and parallel ownership tracks.

- Built an ongoing client relationship with the MDRRMO office through recurring on-site interviews and progress reviews, using their feedback to shape and validate requirements each sprint.

## **[LUNOP](https://github.com/andrianllmm/lunop) (PJDSC 2026)**

_Sept 2026 – Nov 2026_

Leptospirosis surge forecasting and response planning tool for the Iloilo City Health Office.

- Modeled weekly cases with negative binomial regression on lagged rainfall, pooled across 12 cities for stability.

- Backtested on held-out storms against seasonal baselines after tree models failed to beat a naive last-week forecast.

- Turned forecasts into ranked barangay priorities and dated actions, refreshed daily via a GitHub Actions job.

## **[Grizzly](https://github.com/andrianllmm/grizzly)**

_Aug 2026 – present_

Programming language for tabular data transformation, built from scratch in Rust as an alternative to pandas.

- Built a dependency-free interpreter in Rust, from scanner and recursive descent parser to tree-walking evaluator.

- Designed row-context semantics and pipe syntax so data pipelines read in execution order, with 20+ built-in verbs for filtering, grouping, joins, and CSV I/O.

- Shipped a WebAssembly browser playground, a Jupyter kernel, and a VS Code extension for the language.

## **[Iskommerce](https://github.com/andrianllmm/iskommerce)**

_Mar 2026 – May 2026_

University-based C2C marketplace platform modeling informal student trading behavior in a structured system.

- Led a team through a 3-month Agile cycle to ship a full-stack C2C marketplace with a modular monolith architecture.

- Implemented WebSocket-based messaging and notifications, keeping buyer-seller conversations tied to each listing and users updated in real time.

- Developed semantic search, similar-listing recommendations, and a personalized homepage on pgvector and local embeddings.

## **[Manobela](https://github.com/popcorn-prophets/manobela) (TrackTech Hackathon Winner)**

_Dec 2025 – Feb 2026_

Driver monitoring system using real-time computer vision for in-vehicle safety.

- Led a 5-person team to deliver a deployed driver-monitoring system in a 3-week hackathon sprint, winning 1st place among 8 teams at TrackTech Hackathon 2026.

- Built a real-time computer vision pipeline (MediaPipe, YOLOv8, OpenCV, ONNX Runtime) detecting drowsiness, distraction, and phone use via eye-aspect-ratio, PERCLOS, and gaze-tracking models.

- Designed a WebRTC streaming architecture that offloads inference to the backend, keeping the mobile app lightweight for real-time alerts.

## **[Aklish](https://github.com/andrianllmm/aklish)**

_Jan 2025 – July 2025_

Crowdsourced Aklanon-English translation platform with NLP tools for an underserved Philippine language.

- Encoded 5,000+ dictionary entries from a printed source into a crowdsourced Aklanon-English dictionary.

- Implemented a spellchecker combining SymSpellPy, LemmInflect, and a custom-built Aklanon stemmer (AklStemmer) to catch inflected-word errors in both languages.

- Conducted user testing with 100+ native speakers and iterated on UX improvements based on their feedback.

# Volunteer Experience

## **Research and Development Officer**

_Sept 2026 – present_

_UPV Data Science Society_

- Founding officer leading the organization's research and development initiatives for 100+ members.

- Designed and led DataLeaks, a 6-session data science workshop series covering NumPy, Pandas, data cleaning, EDA, Git, statistical learning, and machine learning, capped by an independent mini-project.

## **Web Developer (Branding & Creative)**

_Jan 2026 – May 2026_

_UP Data Science Society_

- Co-planned and built the organization's website from initial development through launch, shipping the branding and creative team's first production site.

- Developed a Spotify Wrapped-style personal-data visualization site featured by the organization, reaching 1,000+ viewers.

## **Lead Web Developer**

_Sept 2025 – May 2026_

_Pagbutlak — Student Publication, College of Arts and Sciences_

- Architected a CMS with authentication, role-based access control, and media uploads, replacing WordPress for 50+ editorial users.

- Built a migration pipeline that moved 300+ legacy articles from WordPress into the new architecture.

## **Web Developer**

_Sept 2024 – Sept 2025_

_Komsai.Org — Computer Science Student Organization_

- Rebuilt the organization's website from a legacy implementation to a modern web stack.

- Restructured content organization across the site, reducing update overhead for 10+ maintainers.

# Awards

## **Philippine Startup Challenge XI (DICT Region VI)**

_Oct 2026_

Regional Champion and National Qualifier — co-founded sentimo, an AI accounting app for Filipino micro businesses, and pitched a working web and mobile prototype.

## **Hack Iloilo 2026 (Iloilo Provincial Government)**

_Oct 2026_

Champion — led a 5-person team to build a capacity planning platform with SMS booking for a provincial rice processing complex, out of 10 finalist teams.

## **Hack4Gov National CTF 2026 (DICT & CERT-PH)**

_Oct 2026_

1st Runner-Up (Team) — national cybersecurity competition, specialized in web security.

## **RELX REPH AI Summit 2026 Hackathon**

_Oct 2026_

1st Runner-Up — led a 3-person team to build an AI churn-risk tool for customer success teams in a 5-hour sprint.

## **Quantum Computing and Cybersecurity Hackathon 2026 (QCSP)**

_June 2026_

1st Place — Philippines' first quantum-themed cybersecurity hackathon, specialized in Classical-Quantum challenges.

## **Hack4Gov National CTF 2025 (DICT & CERT-PH)**

_Oct 2025_

1st Runner-Up (Team) and 2nd Runner-Up (Individual) — national cybersecurity competition, specialized in web security.

# Skills

**Programming Languages:** Python, TypeScript, JavaScript, Java, Rust, R

**AI / ML:** PyTorch, TensorFlow, Scikit-learn, Pandas, LangChain, LangGraph, RAG pipelines, vector databases (pgvector), LLM evaluation

**Frontend:** React, Next.js, React Native, Expo, Astro, TailwindCSS

**Backend:** FastAPI, Django, Express.js, NestJS

**Databases:** PostgreSQL, Supabase, Firebase

**Tools:** n8n, Git, Docker, AWS, CI/CD, Stripe, Vercel, Render, Railway
