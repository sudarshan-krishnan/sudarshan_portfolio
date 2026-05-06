export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  status?: 'incoming' | 'past';
};

export const experience: Experience[] = [
  {
    company: 'IBM',
    role: 'Machine Learning Engineer Intern',
    period: 'Summer 2026',
    location: 'Incoming',
    status: 'incoming',
    bullets: ['Joining the ML Engineering team — Data Science & MLOps'],
  },
  {
    company: 'Toyota Connected NA',
    role: 'ML Intern · Operations & Data Services',
    period: 'Jun – Aug 2025',
    location: 'Plano, TX',
    status: 'past',
    bullets: [
      'Deployed quantized FastVLM (0.5B) on mobile for parking-assist — sub-700MB footprint, 1–2 FPS spatial reasoning',
      'Reduced cross-modal latency 37% via distillation, QAT, and CLIP preprocessing',
      'Modeled 200K+ forklift error logs across Costco fleets in UT/CA/WA — Bayesian causal models for repair cost & duration',
    ],
  },
  {
    company: 'BAE Systems',
    role: 'Student Intern (Co-Op)',
    period: 'Aug 2024 – Jun 2025',
    location: 'Endicott, NY',
    status: 'past',
    bullets: [
      'Built ML demand forecasting across 74 outstations + 16 hubs — R² = 0.928, MAE = 8 units',
      'Engineered 40+ features via Dask (7–8× faster than Pandas), integrated into Power BI star-schema',
      'Presented predictive insights at the BAE Systems Annual Shareholders\' Meeting',
    ],
  },
  {
    company: 'Medical Informatics Engineering',
    role: 'Software Developer Intern',
    period: 'Sep 2023 – Apr 2025',
    location: 'Fort Wayne, IN',
    status: 'past',
    bullets: [
      'Architected cloud-native EHR with HL7/FHIR — serverless AWS (Lambda, API Gateway, DynamoDB)',
      'Hemophilia predisposition model (N=85) using SNP-derived allelic features — TensorFlow + scikit-learn MLOps',
      'Applied OpenAI NLP for medical record summarization across multi-omics data',
    ],
  },
];
