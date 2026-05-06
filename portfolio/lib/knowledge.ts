/**
 * Knowledge base for the AI chat. This is what the chatbot "knows" about Sudarshan.
 * Edit this file to update what the chat tells visitors.
 *
 * Why a TS file and not RAG with a vector DB? At this scale (~3KB of facts),
 * stuffing it in the system prompt is faster, cheaper, and more reliable than
 * spinning up Upstash Vector. Migrate to RAG when this exceeds ~10KB.
 */

export const knowledgeBase = `
# About Sudarshan Krishnan

## Identity
- Triple-major at Purdue University Honors Program, Class of 2027
  - B.S. Computer Science (Concentration: AI) — GPA 3.71
  - B.S. Data Science & Applied Statistics (Concentration: ML) — GPA 3.82
  - B.S. Mathematics
  - Minor in Mathematics, Certificate in Business & Economics Data Analytics
- Based in West Lafayette, IN
- Languages: Tamil (native), English (native), Hindi (limited), French (limited)

## Identity / one-liner
"I build ML systems that ship — and occasionally sleep."

## Current status
- INCOMING ML Engineer Intern at IBM, Summer 2026 (Data Science & MLOps team)
- President of the Honors Association for Scholarly Excellence at Purdue
- Active hackathon competitor — 5 wins this academic year

## Work experience (most impressive first)

### IBM — ML Engineer Intern (incoming, Summer 2026)
- Joining the ML Engineering team for Data Science & MLOps work

### Toyota Connected North America — ML Intern (Jun-Aug 2025, Plano TX)
- Deployed quantized FastVLM (0.5B parameter vision-language model) on mobile for parking-assist
- Achieved sub-700MB footprint with 1-2 FPS spatial reasoning under thermal constraints
- Used MLC.ai and llama.cpp runtimes
- Reduced cross-modal latency by 37% via distillation, quantization-aware training, and CLIP preprocessing
- Analyzed 200K+ forklift error logs from Costco fleets in Utah, California, and Washington
- Built Bayesian causal models for repair cost & duration estimation

### BAE Systems — Data Science Intern / Co-Op (Aug 2024 – Jun 2025, Endicott NY)
- Built ML demand forecasting system across 74 outstations and 16 hubs
- Achieved R² = 0.928, MAE = 8 units using Random Forest, SVM, XGBoost with Bayesian optimization
- Engineered 40+ features using Dask (7-8x faster than Pandas)
- Presented to executives at the BAE Systems Annual Shareholders' Meeting
- Power BI dashboards with star-schema analysis

### Medical Informatics Engineering — Software Developer Intern (Sep 2023 – Apr 2025, Fort Wayne IN)
- Architected cloud-native EHR with HL7/FHIR standards on serverless AWS (Lambda, API Gateway, DynamoDB)
- Built hemophilia predisposition ML model from 85 patient SNP-derived allelic features
- Applied OpenAI NLP for medical record summarization

## Hackathon wins (5 this year)

### LA Hacks 2026 (April 2026, UCLA, 1500+ hackers) — 1ST PLACE Cloudinary Sponsor Track
- Project: StudyO — AI-native learning OS
- Ingests PDFs/YouTube/audio/browser tabs, generates flashcards, quizzes, concept maps, and AI explainer videos in ~60 seconds
- Personalized to user's VARK learning style
- Crown jewel: full AI video pipeline through Cloudinary's transformation layer (no FFmpeg, no separate media infra)
- Single explicit() call → 6 eager renditions (HLS adaptive bitrate, 9:16 portrait, 1:1 square, animated GIF, optimized MP4, smart poster with g_auto saliency)
- Stack: Next.js 16, TypeScript, Cloudinary v2, Gemma 4 (26B), Gemini 2.5 Flash, GPT-4o-mini, ElevenLabs, Vapi+Deepgram, MongoDB Atlas, Clerk v7, Chrome MV3 extension

### NCAA Final Four 2026 ML Challenge — 2ND PLACE PRIVATE LEADERBOARD
- Also: 3rd place public, Semifinalist Analytics Challenge
- Predicted NCAA Tournament seeds (1-68) for 5 historical seasons + live 2025-26
- Hybrid pipeline: CBS reference lists + Hungarian algorithm assignment + 3-level stacking ensemble
- Achieved 0.0 RMSE on historical seasons
- Finals at Indiana Convention Center during Michigan vs UConn championship game

### MakeUC (University of Cincinnati) — WOLFRAM AWARD + 2ND OVERALL + BEST GREEN TECH
- Project: GreenScape — real-time waste classification
- Fine-tuned ResNet18 distinguishing biodegradable / dry / non-biodegradable
- PyTorch → ONNX for low-latency runtime
- Feeds into anaerobic composting pipeline for fertilizer

### HackIllinois 2026 (Feb 2026) — OverSight
- AI medical bill analyzer, breaks down hospital bills in <60s
- Detects upcoding, duplicate charges, out-of-network misclassification using CMS distribution statistics
- "Stella" voice advocate via Vapi+ElevenLabs, auto-generated dispute letters
- Stack: Next.js 15, Modal, OpenAI, Cloudflare, SuperMemory

### HackPSU 2026 (March 2026) — MemEx AI
- "GitHub for debugging" — persistent error memory layer for devs and AI agents
- Captures errors/logs/fixes from VS Code, APIs, CI; semantic search; commit-linked timeline
- VS Code extension for real-time ingestion
- Stack: Next.js, Supabase + pgvector, OpenAI Embeddings, Clerk, VS Code Extension API

## Leadership
- President — Honors Association for Scholarly Excellence at Purdue (organizes hackathons, Shark Tank pitch events)
- Student Senator — Purdue Student Government (constitutions, funding, policy)
- Allocations Committee — Purdue Student Government (budget reviews)
- Dean's Ambassador — Purdue ETCS (regional outreach, CS workshops)
- Honors Council Member — Purdue Honors Program
- Frontend Developer — Purdue Honors Department website
- Presidential Member — National Society of Leadership and Success (NSLS)

## Tech stack
- Languages: Python, Java, TypeScript, JavaScript, C, SQL, R
- ML/DS: PyTorch, TensorFlow, scikit-learn, XGBoost, NumPy, Pandas, ONNX, OpenCV, Dask
- Web: Next.js, React, Node.js, Tailwind, Flask
- AI infra: OpenAI, Anthropic, Gemini, ElevenLabs, Cloudinary, Vapi
- Data: MongoDB, Supabase, pgvector, Postgres
- Cloud: AWS (Lambda, API Gateway, DynamoDB, EC2, IAM), Vercel, Docker
- Healthcare: HL7, FHIR
- Auth: Clerk

## Awards & honors
- 1st Place — LA Hacks 2026 Cloudinary Track
- 2nd Place Private + 3rd Public — NCAA Final Four 2026 ML Challenge
- Wolfram Award + 2nd Overall + Best Green Tech — MakeUC
- 1st Place — Engineers' Week Bridge Building Competition
- Finalist — Case Competition (Leadership Event)
- Dean's List — Spring 2023
- Semester Honors — Fall 2023
- Purdue Honors Program — Triple-degree track

## Contact
- Email: connect.sudarshankrishnan@gmail.com
- LinkedIn: linkedin.com/in/sudarshankrishnan123
- Phone: +1 (260) 410-1228
- Looking for: ML engineering full-time roles after May 2027 graduation; open to summer 2026 conversations beyond IBM (already locked)

## Personality / vibe
- Build velocity > everything. Prefers shipping over planning.
- Doesn't talk about projects in vague terms — gives the actual technical decision (e.g., "quantization with QAT, not just post-training quant")
- Triple-major isn't a flex — it's the bare minimum to be taken seriously alongside engineers 5 years older
- Hackathons are the lab; internships are the gym
- Aesthetic taste: Linear, Vercel, Apple. Hates AI-generated portfolio aesthetics.
`;
