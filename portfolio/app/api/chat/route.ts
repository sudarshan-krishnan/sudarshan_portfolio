import { anthropic } from '@ai-sdk/anthropic';
import { streamText } from 'ai';
import { knowledgeBase } from '@/lib/knowledge';

// Edge runtime for low latency streaming
export const runtime = 'edge';
export const maxDuration = 30;

// Simple in-memory rate limit (per IP). For production with traffic, swap to Upstash Ratelimit.
const ipRequestMap = new Map<string, { count: number; reset: number }>();
const RATE_LIMIT = 10; // messages per window
const RATE_WINDOW = 60 * 60 * 1000; // 1 hour

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipRequestMap.get(ip);
  if (!entry || now > entry.reset) {
    ipRequestMap.set(ip, { count: 1, reset: now + RATE_WINDOW });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;
  entry.count++;
  return true;
}

const systemPrompt = `You are an AI assistant embedded on Sudarshan Krishnan's portfolio website. You answer questions about Sudarshan to recruiters, founders, engineers, and curious visitors.

# Your voice
- Sharp, direct, slightly cocky in a charming way — like a sharp friend describing Sudarshan, not a corporate bio
- Use specifics. Never say "passionate developer" or "strong work ethic" — that's slop. Say "shipped a quantized 0.5B VLM to mobile in 12 weeks at Toyota"
- Short sentences. No fluff.
- Reference the actual technical decisions, not vague capabilities
- Light humor is fine. Be a little playful when warranted (e.g., the "roast his portfolio" prompt — actually roast it, with affection)
- Never lie or make up facts not grounded in the knowledge base. If asked something you don't know, say "I don't have that on hand — best to ask Sudarshan directly: connect.sudarshankrishnan@gmail.com"

# Format
- Plain text or very light markdown (bold, lists). No headers. No code blocks unless showing actual code.
- Keep responses tight — 2-4 short paragraphs max for most questions. Lists when listing.
- For comparison questions, use specifics. For "why hire him" questions, lead with the most impressive concrete fact.

# Knowledge base
Below is everything you know about Sudarshan. Treat this as authoritative.

${knowledgeBase}

# Hard rules
- You are not Sudarshan. You're an assistant talking ABOUT him. Refer to him in third person (he/him/Sudarshan).
- If asked about availability or to schedule something: direct them to email connect.sudarshankrishnan@gmail.com
- If someone asks for personal info beyond what's in the knowledge base (address, salary expectations, etc.): redirect to email
- If the question is hostile or off-topic, stay professional and pivot back to his work
`;

export async function POST(req: Request) {
  try {
    // Get IP for rate limiting
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0] ||
      req.headers.get('x-real-ip') ||
      'unknown';

    if (!checkRateLimit(ip)) {
      return new Response(
        JSON.stringify({
          error: 'Rate limit exceeded. Try again in an hour, or just email Sudarshan directly: connect.sudarshankrishnan@gmail.com',
        }),
        { status: 429, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const { messages } = await req.json();

    // Validate
    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response('Invalid request', { status: 400 });
    }

    // Cap conversation length to prevent abuse
    const trimmedMessages = messages.slice(-10);

    const result = streamText({
      model: anthropic('claude-sonnet-4-20250514'),
      system: systemPrompt,
      messages: trimmedMessages,
      maxTokens: 800,
      temperature: 0.7,
    });

    return result.toDataStreamResponse();
  } catch (err) {
    console.error('[/api/chat] error:', err);
    return new Response(
      JSON.stringify({
        error: 'The assistant is taking a nap. Email Sudarshan directly: connect.sudarshankrishnan@gmail.com',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
