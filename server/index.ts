import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { z } from 'zod';
import { getAudit, getBrief, listBriefs, saveBrief } from './store.ts';
import { researchBrief } from './research.ts';

const app = express();
app.use(cors()); app.use(express.json({ limit: '1mb' }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', mode: process.env.OPENAI_API_KEY ? 'live' : 'demo' }));
app.get('/api/briefs', async (_req, res, next) => { try { res.json(await listBriefs()); } catch (error) { next(error); } });
app.get('/api/briefs/:id', async (req, res, next) => { try { const b = await getBrief(req.params.id); if (b) res.json(b); else res.status(404).json({ error: 'Brief not found' }); } catch (error) { next(error); } });
app.get('/api/briefs/:id/audit', async (req, res, next) => { try { res.json(await getAudit(req.params.id)); } catch (error) { next(error); } });
app.post('/api/research', async (req, res) => {
  try {
    const input = z.object({ market: z.string().min(2), geography: z.string().min(2), objective: z.string().min(10), period: z.string().min(4) }).parse(req.body);
    const brief = await researchBrief(input); res.status(201).json(await saveBrief(brief, 'Generated with live research', brief.author));
  } catch (error) { res.status(400).json({ error: error instanceof Error ? error.message : 'Research failed' }); }
});
app.patch('/api/briefs/:id/status', async (req, res, next) => {
  try {
    const b = await getBrief(req.params.id); if (!b) return res.status(404).json({ error: 'Brief not found' });
    const body = z.object({ status: z.enum(['draft','in_review','approved']), actor: z.string(), reviewerNote: z.string().optional() }).parse(req.body);
    b.status = body.status; b.reviewerNote = body.reviewerNote ?? b.reviewerNote;
    return res.json(await saveBrief(b, `Status changed to ${body.status.replace('_',' ')}`, body.actor));
  } catch (error) { next(error); }
});
app.use((err: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => { void next; res.status(400).json({ error: err instanceof Error ? err.message : 'Invalid request' }); });
const port = Number(process.env.PORT || 8788);
if (process.env.VERCEL !== '1') app.listen(port, '127.0.0.1', () => console.log(`Briefly API listening on http://127.0.0.1:${port}`));

export default app;
