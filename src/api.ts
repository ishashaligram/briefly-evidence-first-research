import type { AuditEvent, Brief, BriefStatus, ResearchRequest } from './types';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(path, { ...options, headers: { 'Content-Type': 'application/json', ...options?.headers } });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Something went wrong');
  return data as T;
}
export const api = {
  list: () => request<Brief[]>('/api/briefs'),
  audit: (id: string) => request<AuditEvent[]>(`/api/briefs/${id}/audit`),
  research: (body: ResearchRequest) => request<Brief>('/api/research', { method: 'POST', body: JSON.stringify(body) }),
  setStatus: (id: string, status: BriefStatus, actor: string, reviewerNote?: string) => request<Brief>(`/api/briefs/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status, actor, reviewerNote }) })
};
