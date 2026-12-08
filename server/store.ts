import { neon } from '@neondatabase/serverless';
import type { AuditEvent, Brief } from '../src/types.ts';
import { demoBrief } from './demo.ts';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error('DATABASE_URL is required. Connect a Neon Postgres database in Vercel or set it in .env.');

const sql = neon(databaseUrl);
let initialization: Promise<void> | undefined;

function initialize() {
  if (!initialization) {
    initialization = (async () => {
      await sql`CREATE TABLE IF NOT EXISTS briefs (id TEXT PRIMARY KEY, payload JSONB NOT NULL, updated_at TIMESTAMPTZ NOT NULL)`;
      await sql`CREATE TABLE IF NOT EXISTS audit (id BIGSERIAL PRIMARY KEY, brief_id TEXT NOT NULL, action TEXT NOT NULL, actor TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL)`;
      const existing = await sql`SELECT id FROM briefs WHERE id = ${demoBrief.id} LIMIT 1`;
      if (!existing.length) {
        await sql`INSERT INTO briefs (id, payload, updated_at) VALUES (${demoBrief.id}, ${JSON.stringify(demoBrief)}::jsonb, ${demoBrief.updatedAt})`;
        await sql`INSERT INTO audit (brief_id, action, actor, created_at) VALUES (${demoBrief.id}, 'Created evidence-backed draft', ${demoBrief.author}, ${demoBrief.createdAt})`;
      }
    })();
  }
  return initialization;
}

export async function listBriefs(): Promise<Brief[]> {
  await initialize();
  const rows = await sql`SELECT payload FROM briefs ORDER BY updated_at DESC`;
  return rows.map((row) => row.payload as Brief);
}

export async function getBrief(id: string): Promise<Brief | undefined> {
  await initialize();
  const rows = await sql`SELECT payload FROM briefs WHERE id = ${id} LIMIT 1`;
  return rows[0]?.payload as Brief | undefined;
}

export async function saveBrief(brief: Brief, action: string, actor: string): Promise<Brief> {
  await initialize();
  brief.updatedAt = new Date().toISOString();
  await sql.transaction([
    sql`INSERT INTO briefs (id, payload, updated_at) VALUES (${brief.id}, ${JSON.stringify(brief)}::jsonb, ${brief.updatedAt})
      ON CONFLICT (id) DO UPDATE SET payload = EXCLUDED.payload, updated_at = EXCLUDED.updated_at`,
    sql`INSERT INTO audit (brief_id, action, actor, created_at) VALUES (${brief.id}, ${action}, ${actor}, ${brief.updatedAt})`,
  ]);
  return brief;
}

export async function getAudit(id: string): Promise<AuditEvent[]> {
  await initialize();
  const rows = await sql`SELECT id, brief_id, action, actor, created_at FROM audit WHERE brief_id = ${id} ORDER BY id DESC`;
  return rows.map((row) => ({
    id: Number(row.id),
    briefId: String(row.brief_id),
    action: String(row.action),
    actor: String(row.actor),
    createdAt: new Date(String(row.created_at)).toISOString(),
  }));
}
