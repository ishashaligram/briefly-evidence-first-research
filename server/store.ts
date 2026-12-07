import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import type { AuditEvent, Brief } from '../src/types.ts';
import { demoBrief } from './demo.ts';

mkdirSync('data', { recursive: true });
const db = new Database('data/briefly.db');
db.exec(`CREATE TABLE IF NOT EXISTS briefs (id TEXT PRIMARY KEY, payload TEXT NOT NULL, updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS audit (id INTEGER PRIMARY KEY AUTOINCREMENT, brief_id TEXT NOT NULL, action TEXT NOT NULL, actor TEXT NOT NULL, created_at TEXT NOT NULL);`);

if (!db.prepare('SELECT id FROM briefs WHERE id = ?').get(demoBrief.id)) {
  db.prepare('INSERT INTO briefs VALUES (?, ?, ?)').run(demoBrief.id, JSON.stringify(demoBrief), demoBrief.updatedAt);
  db.prepare('INSERT INTO audit (brief_id, action, actor, created_at) VALUES (?, ?, ?, ?)').run(demoBrief.id, 'Created evidence-backed draft', demoBrief.author, demoBrief.createdAt);
}

export function listBriefs(): Brief[] {
  return (db.prepare('SELECT payload FROM briefs ORDER BY updated_at DESC').all() as { payload: string }[]).map(r => JSON.parse(r.payload) as Brief);
}
export function getBrief(id: string): Brief | undefined {
  const row = db.prepare('SELECT payload FROM briefs WHERE id = ?').get(id) as { payload: string } | undefined;
  return row ? JSON.parse(row.payload) as Brief : undefined;
}
export function saveBrief(brief: Brief, action: string, actor: string): Brief {
  brief.updatedAt = new Date().toISOString();
  db.prepare('INSERT INTO briefs VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET payload=excluded.payload, updated_at=excluded.updated_at').run(brief.id, JSON.stringify(brief), brief.updatedAt);
  db.prepare('INSERT INTO audit (brief_id, action, actor, created_at) VALUES (?, ?, ?, ?)').run(brief.id, action, actor, brief.updatedAt);
  return brief;
}
export function getAudit(id: string): AuditEvent[] {
  return db.prepare('SELECT id, brief_id as briefId, action, actor, created_at as createdAt FROM audit WHERE brief_id = ? ORDER BY id DESC').all(id) as AuditEvent[];
}
