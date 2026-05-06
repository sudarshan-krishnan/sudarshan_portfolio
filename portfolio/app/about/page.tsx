import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin, FileText } from 'lucide-react';

export const metadata = {
  title: 'About',
  description: 'ML Engineer, triple-major at Purdue Honors, hackathon habit.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-32 md:px-12">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-violet">
        About
      </p>
      <h1 className="mt-3 font-serif text-display-lg italic text-bone">
        Hi, I'm Sudarshan.
      </h1>

      <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-[300px_1fr]">
        {/* Photo + meta */}
        <div className="space-y-6">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-void-300 bg-void-100">
            <Image
              src="/sudarshan.jpg"
              alt="Sudarshan Krishnan"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 300px"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-bone/5" />
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="flex items-center gap-2 text-bone-300">
              <MapPin className="h-3.5 w-3.5 text-violet" />
              West Lafayette, IN
            </div>
            <a
              href="mailto:connect.sudarshankrishnan@gmail.com"
              data-cursor="link"
              className="flex items-center gap-2 text-bone-100 hover:text-violet-glow"
            >
              <Mail className="h-3.5 w-3.5 text-violet" />
              connect.sudarshankrishnan@gmail.com
            </a>
            <a
              href="/resume.pdf"
              data-cursor="link"
              className="flex items-center gap-2 text-bone-100 hover:text-violet-glow"
            >
              <FileText className="h-3.5 w-3.5 text-violet" />
              Resume (PDF)
            </a>
          </div>
        </div>

        {/* Bio */}
        <div className="font-serif text-lg leading-relaxed text-bone-100 md:text-xl">
          <p>
            I'm an{' '}
            <span className="text-bone">ML engineer</span> and triple-major at{' '}
            <span className="text-bone">Purdue Honors</span>, studying Computer Science,
            Data Science, and Mathematics.
          </p>
          <p className="mt-6">
            I've shipped production machine learning at{' '}
            <span className="text-violet-glow">IBM</span> (incoming),{' '}
            <span className="text-violet-glow">Toyota Connected</span>,{' '}
            <span className="text-violet-glow">BAE Systems</span>, and{' '}
            <span className="text-violet-glow">Medical Informatics Engineering</span> —
            quantizing vision-language models for mobile, forecasting demand across 74
            logistics hubs, and building HL7/FHIR clinical platforms.
          </p>
          <p className="mt-6">
            On weekends I win hackathons. The latest was{' '}
            <span className="text-bone">1st place at LA Hacks 2026</span> — the largest
            collegiate hackathon on the West Coast, 1,500+ hackers — for{' '}
            <Link href="/work/studyo" className="link-underline text-violet-glow" data-cursor="link">
              StudyO
            </Link>
            , an AI-native learning OS that turns browser tabs into study sessions.
          </p>
          <p className="mt-6">
            I care about ML systems that{' '}
            <em className="text-bone">actually ship</em> — production constraints,
            messy data, latency budgets, and the parts of ML engineering that don't
            fit neatly into a Jupyter notebook.
          </p>

          {/* Currently building */}
          <div className="mt-12 rounded-2xl border border-violet/20 bg-violet/5 p-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-violet">
              ✦ Currently building
            </p>
            <p className="mt-3 font-sans text-sm leading-relaxed text-bone-100">
              Wrapping up end-of-semester coursework (RL, ML competitions, OS, cybersec
              labs). Prepping for IBM ML Engineering this summer. Already plotting the
              next hackathon project — likely something around persistent agent memory
              or on-device VLM inference. Always open to collab.
            </p>
            <p className="mt-3 font-mono text-[10px] text-bone-400">
              Last updated: weekly · this is a living section
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
