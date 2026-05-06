export type Project = {
  slug: string;
  title: string;
  tagline: string;
  emoji: string;
  year: string;
  category: 'hackathon' | 'work' | 'research';
  description: string;
  award?: string;
  stack: string[];
  links: {
    github?: string;
    devpost?: string;
    demo?: string;
    video?: string;
    paper?: string;
  };
  // Featured on homepage
  featured: boolean;
  // Order on homepage
  order?: number;
};

export const projects: Project[] = [
  {
    slug: 'studyo',
    title: 'StudyO',
    tagline: 'Your tabs, turned into a study session.',
    emoji: '📚',
    year: '2026',
    category: 'hackathon',
    award: '🥇 1st Place — Cloudinary Track · LA Hacks 2026',
    description:
      'AI-native learning OS that ingests PDFs, YouTube videos, audio lectures, and open browser tabs — then generates flashcards, quizzes, concept maps, and multi-format AI explainer videos in ~60 seconds, personalized to the user\'s VARK learning style. Crown jewel: full AI video pipeline running entirely through Cloudinary\'s transformation layer — no FFmpeg, no separate media infra. One explicit() call produces 6 eager renditions.',
    stack: ['Next.js 16', 'TypeScript', 'Cloudinary', 'Gemini 2.5 Flash', 'GPT-4o-mini', 'ElevenLabs', 'Vapi', 'MongoDB Atlas', 'Clerk'],
    links: {
      devpost: 'https://devpost.com/software/studyo',
    },
    featured: true,
    order: 1,
  },
  {
    slug: 'fastvlm-toyota',
    title: 'FastVLM Parking Assistant',
    tagline: 'Quantized 0.5B vision-language model on mobile.',
    emoji: '🚗',
    year: '2025',
    category: 'work',
    description:
      'Deployed a quantized FastVLM (0.5B) model on mobile for parking-assist at Toyota Connected. Integrated MLC.ai/llama.cpp runtimes to achieve sub-700MB footprint and 1–2 FPS spatial reasoning under thermal constraints. Enhanced model viability through distillation, quantization-aware training, and CLIP preprocessing — reducing cross-modal latency by 37%.',
    stack: ['PyTorch', 'MLC.ai', 'llama.cpp', 'CLIP', 'Quantization', 'Distillation'],
    links: {},
    featured: true,
    order: 2,
  },
  {
    slug: 'bae-forecasting',
    title: 'BAE Demand Forecasting',
    tagline: 'ML supply chain across 74 hubs. R² = 0.928.',
    emoji: '✈️',
    year: '2024',
    category: 'work',
    description:
      'Designed an ML-driven spare-parts demand forecasting system for 74 outstations and 16 major hubs at BAE Systems, incorporating time-series forecasting, seasonality detection, and weather-driven predictive signals. Engineered 40+ feature sets using parallelized Dask workflows (7-8× faster than Pandas). Presented to BAE executives at the Annual Shareholders\' Meeting.',
    stack: ['Python', 'XGBoost', 'Random Forest', 'SVM', 'Bayesian Optimization', 'Dask', 'Power BI'],
    links: {},
    featured: true,
    order: 3,
  },
  {
    slug: 'ncaa-final-four',
    title: 'NCAA Final Four ML Challenge',
    tagline: '2nd place private leaderboard. 0.0 RMSE.',
    emoji: '🏀',
    year: '2026',
    category: 'hackathon',
    award: '🥈 2nd Place Private · 🥉 3rd Public · Semifinalist Analytics',
    description:
      'Two-part competition. The Kaggle ML Challenge asked competitors to predict NCAA Tournament seeds (1–68) for 5 historical seasons + the live 2025-26 season — solved via a hybrid pipeline combining CBS reference lists, Hungarian algorithm assignment, and a 3-level stacking ensemble. Analytics Challenge finals were held at the Indiana Convention Center during the Michigan vs. UConn championship game.',
    stack: ['Python', 'scikit-learn', 'XGBoost', 'CatBoost', 'Hungarian Algorithm', 'Stacking Ensemble'],
    links: {},
    featured: true,
    order: 4,
  },
  {
    slug: 'oversight',
    title: 'OverSight',
    tagline: 'AI medical bill analyzer. Detects upcoding.',
    emoji: '🩺',
    year: '2026',
    category: 'hackathon',
    description:
      'AI-powered medical bill analyzer that turns unreadable hospital bills into actionable breakdowns in under 60 seconds. Detects upcoding, duplicate charges, out-of-network misclassification, and above-benchmark pricing using per-code statistical models built from CMS distribution data. Includes Stella, an AI voice advocate, plus auto-generated dispute letters.',
    stack: ['Next.js 15', 'Modal', 'Vapi', 'ElevenLabs', 'OpenAI', 'Cloudflare', 'SuperMemory'],
    links: {
      devpost: 'https://devpost.com/software/oversight',
    },
    featured: true,
    order: 5,
  },
  {
    slug: 'memex',
    title: 'MemEx AI',
    tagline: 'GitHub for debugging. Semantic error memory.',
    emoji: '🐛',
    year: '2026',
    category: 'hackathon',
    description:
      'A persistent memory layer for developers and AI agents — captures errors, logs, and fixes from VS Code, APIs, and CI pipelines, then organizes them into a searchable system with semantic search and a commit-linked timeline. Ships with a VS Code extension for real-time ingestion and webhook endpoints for GitHub Actions.',
    stack: ['Next.js', 'Supabase', 'pgvector', 'OpenAI Embeddings', 'Clerk', 'VS Code Extension API'],
    links: {
      devpost: 'https://devpost.com/software/memex',
    },
    featured: true,
    order: 6,
  },
  {
    slug: 'greenscape',
    title: 'GreenScape',
    tagline: 'Real-time waste classification. ResNet18.',
    emoji: '🌱',
    year: '2024',
    category: 'hackathon',
    award: '🏆 Wolfram Award · 🥈 2nd Overall · Best Green Tech',
    description:
      'Real-time waste classification system distinguishing biodegradable, dry non-biodegradable, and non-biodegradable trash using a fine-tuned ResNet18 classifier. Converted PyTorch → ONNX for low-latency runtime. Trained on a 600-image augmented dataset across 4 classes — feeds into an anaerobic composting pipeline.',
    stack: ['PyTorch', 'OpenCV', 'ONNX', 'ResNet18'],
    links: {},
    featured: false,
  },
  {
    slug: 'mie-ehr',
    title: 'MIE Clinical Platform',
    tagline: 'HL7/FHIR EHR system + hemophilia ML.',
    emoji: '🏥',
    year: '2024',
    category: 'work',
    description:
      'Architected a cloud-native clinical intelligence platform with real-time data interoperability, leveraging HL7/FHIR standards. Cross-platform mobile-first frontend backed by serverless AWS (Lambda, API Gateway, DynamoDB). Conducted a genomics-based clinical study on Hemophilia predisposition (N=85), engineering a supervised model using SNP-derived allelic features.',
    stack: ['HL7/FHIR', 'AWS Lambda', 'DynamoDB', 'TensorFlow', 'scikit-learn'],
    links: {},
    featured: false,
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
