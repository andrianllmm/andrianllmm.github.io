# Andrian Lloyd Maagma's CV

- Phone: +63 998 391 1727
- Email: [maagmaandrian@gmail.com](mailto:maagmaandrian@gmail.com)
- Location: Philippines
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

# Experience

## **Co-founder**

_Aug 2026 – present_

_[sentimo](https://sentimo.site)_

- Designed a Taglish bookkeeping assistant whose LLM only drafts entries from text, receipts, and voice notes, leaving posting to fixed accounting rules after owner confirmation.

- Fine-tuned FunctionGemma 270M with LoRA on 1,120 synthetic Taglish examples into an on-device model that drafts entries offline on budget phones.

## **AI Automation Engineer**

_Jun 2026 – Aug 2026_

_MorpheLabs_

- Replaced a real estate team's manual booking form with an AI voice agent and n8n workflows that check conflicts, sync calendars, and send reminders, removing staff follow-up.

- Moved face recognition from AWS Rekognition to in-house ArcFace embeddings in pgvector, enabling face clustering so 1,000+ attendees find photos without re-uploading selfies.

## **Backend AI Engineer**

_Jun 2026 – Aug 2026_

_FlyRank AI_

- Built an LLM usage metering and billing engine with quota enforcement, idempotent event recording, and Stripe webhook sync, preventing duplicate charges on retries.

- Developed a hybrid RAG pipeline (keyword + semantic retrieval) with source citations, validated against a labeled evaluation set to catch unsupported claims.

# Projects

## **MIGO** | [Live](https://migoph.pages.dev) | [GitHub](https://github.com/sleeping-angels/migo)

_Mar 2026 – present_

Incident intake system turning residents' Messenger reports into structured incidents for MDRRMO Miagao.

- Designed System 1 extraction of multilingual reports with System 2 fallback, cutting cost per message ~7x and latency under 1s, filling only high-confidence fields and working without either model.

- Led a 5-person team in two-week Agile sprints, organizing 40+ user stories into epics and parallel tracks.

- Held recurring on-site interviews and reviews with MDRRMO, validating requirements with them each sprint.

## **LUNOP** (PJDSC 2026) | [Live](https://lunop.andrianllmm.dev) | [GitHub](https://github.com/andrianllmm/lunop)

_Sep 2026 – Nov 2026_

Leptospirosis surge forecasting and response planning tool for the Iloilo City Health Office.

- Modeled weekly cases with negative binomial regression on lagged rainfall, pooled across 12 cities for stability.

- Backtested on held-out storms against seasonal baselines after tree models failed to beat a naive last-week forecast.

- Turned forecasts into ranked barangay priorities and dated actions, refreshed daily via a GitHub Actions job.

## **SACKTO** (Hack Iloilo 2026 Champion) | [Live](https://sackto.vercel.app)

_Oct 2026_

Capacity planning platform for the provincial government's Iloilo Rice Processing Complex.

- Led a 5-person team in a two-day onsite build, splitting work into dependency-mapped issues and reviewed PRs.

- Forecast palay arrivals ~11 weeks ahead from planting reports with a non-negative least squares lag model, reaching 0.86 province-level R² on held-out municipalities.

- Built LLM parsing of farmers' free-text Hiligaynon SMS into structured bookings, confirmed by the farmer before saving, with a keyword fallback when the model is down.

- Built dryer, storage, and mill load projections that turn overloaded and idle days into suggested actions.

## **Manobela** (TrackTech Hackathon Winner) | [Live](https://manobela.andrianllmm.dev) | [GitHub](https://github.com/popcorn-prophets/manobela)

_Dec 2025 – Feb 2026_

Driver monitoring system using real-time, on-device computer vision for in-vehicle safety.

- Delivered a deployed driver-monitoring app in a 3-week hackathon sprint as team lead, winning 1st place.

- Built a real-time CV pipeline (MediaPipe, YOLOv8, OpenCV, ONNX Runtime) detecting drowsiness, distraction, and phone use, with calibration and debouncing to cut false alerts.

- Moved inference from a WebRTC backend onto the phone after the hackathon, so monitoring works offline at 10+ fps on a budget device.

## **Iskommerce** | [Live](https://iskommerce.andrianllmm.dev) | [GitHub](https://github.com/andrianllmm/iskommerce)

_Mar 2026 – May 2026_

Campus marketplace for UP Visayas students with a content-based recommendation system for listings.

- Built a personalized feed ranking listings against user embeddings, learned from searches, likes, messages, and purchases weighted by signal strength and recency, with recent listings mixed in for variety and cold starts.

- Added similar-item recommendations and semantic search on the same MiniLM embeddings and pgvector index, running the model in-process instead of through a paid API.

- Designed the full-stack app as a modular monolith, with real-time WebSocket chats tied to each listing.

## **Grizzly** | [Live](https://grizzly.andrianllmm.dev) | [GitHub](https://github.com/andrianllmm/grizzly)

_Aug 2026 – present_

Programming language for tabular data transformation, built from scratch in Rust as an alternative to pandas.

- Wrote a dependency-free interpreter in Rust, from scanner and recursive descent parser to tree-walking evaluator.

- Shipped a WebAssembly browser playground, a Jupyter kernel, and a VS Code extension for the language.

# Awards

## **Philippine Startup Challenge XI (DICT Region VI)**

_Oct 2026_

Regional Champion and National Qualifier — co-founded sentimo, an AI accounting app for Filipino micro businesses.

## **Hack Iloilo 2026 (Iloilo Provincial Government)**

_Oct 2026_

Champion — built capacity planning with SMS booking for a provincial rice processing complex.

## **Hack4Gov National CTF (DICT & CERT-PH)**

_Oct 2026_

1st Runner-Up (Team) in 2025 and 2026, and 2nd Runner-Up (Individual) in 2025, specializing in web security.

## **RELX REPH AI Summit 2026 Hackathon**

_Oct 2026_

1st Runner-Up — built an AI churn-risk tool for customer success teams in a 5-hour sprint.

# Volunteer Experience

## **Research and Development Officer**

_Sep 2026 – present_

_UPV Data Science Society_

- Founding officer leading the organization's research and development initiatives for 100+ members.

- Designed and led DataLeaks, a 6-session data science workshop series covering NumPy, Pandas, data cleaning, EDA, Git, statistical learning, and machine learning, capped by an independent mini-project.

## **Web Developer (Branding & Creative)**

_Jan 2026 – present_

_UP Data Science Society_

- Audited the organization's website for accessibility, UI, and content consistency while contributing to its development.

- Created a Spotify Wrapped-style data visualization site featured by the organization, reaching 1,000+ viewers.

## **Lead Web Developer**

_Sep 2025 – present_

_Pagbutlak — Student Publication, College of Arts and Sciences_

- Architected a CMS with auth, RBAC, and media uploads, replacing WordPress for 50+ editorial users.

- Migrated 300+ legacy articles from WordPress into the new CMS through a custom pipeline.

# Skills

**AI / ML:** PyTorch, TensorFlow, Hugging Face (LoRA), Scikit-learn, statsmodels, Pandas, OpenCV, MediaPipe, YOLO

**LLM Applications:** LangChain, LangGraph, Vercel AI SDK, RAG pipelines, embeddings, vector databases

**Languages:** Python, TypeScript, JavaScript, SQL, Rust, Java, R

**Backend:** FastAPI, Django, NestJS, Express.js, WebSockets, WebRTC

**Frontend:** React, Next.js, React Native, Expo, TailwindCSS

**Data & Infra:** PostgreSQL (PostGIS), Redis, Supabase, Firebase, Docker, AWS, GitHub Actions, Vercel, n8n, Stripe
