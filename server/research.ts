import OpenAI from 'openai';
import { z } from 'zod';
import type { Brief, ResearchRequest } from '../src/types.ts';

const briefSchema = z.object({
  title: z.string(), subtitle: z.string(), executiveSummary: z.string(),
  claims: z.array(z.object({ text: z.string(), sourceIds: z.array(z.string()), confidence: z.enum(['high','medium','low']), verification: z.enum(['verified','review','unsupported']), note: z.string().optional() })),
  sources: z.array(z.object({ id: z.string(), title: z.string(), publisher: z.string(), url: z.string().url(), publishedAt: z.string(), tier: z.enum(['primary','authoritative','secondary']) })),
  keyTakeaways: z.array(z.string()), opportunities: z.array(z.string()), risks: z.array(z.string()), methodology: z.string()
});

export async function researchBrief(input: ResearchRequest): Promise<Brief> {
  if (!process.env.OPENAI_API_KEY) throw new Error('Live research needs OPENAI_API_KEY. Demo mode is ready without it.');
  const client = new OpenAI();
  const response = await client.responses.create({
    model: process.env.OPENAI_MODEL || 'gpt-5-mini',
    tools: [{ type: 'web_search_preview' }],
    input: `Create a decision-grade one-page market brief about ${input.market} in ${input.geography}, covering ${input.period}. Objective: ${input.objective}. Use primary or authoritative sources wherever possible. Every factual or numerical claim must contain sourceIds pointing to supplied sources. Never invent figures or URLs. Mark uncertain claims for review. Return strict JSON with title, subtitle, executiveSummary, claims, sources, keyTakeaways, opportunities, risks, methodology. Each source needs id, title, publisher, url, publishedAt, tier.`,
    text: { format: { type: 'json_object' } }
  });
  const parsed = briefSchema.parse(JSON.parse(response.output_text));
  const timestamp = new Date().toISOString();
  return { ...parsed, id: crypto.randomUUID(), market: input.market, geography: input.geography, period: input.period, createdAt: timestamp, updatedAt: timestamp, status: 'draft', author: 'Isha · Analyst', sources: parsed.sources.map(s => ({ ...s, accessedAt: timestamp.slice(0,10) })), claims: parsed.claims.map((c, i) => ({ ...c, id: `c${i+1}` })) };
}
