import { useEffect, useMemo, useState } from 'react';
import { Activity, ArrowUpRight, BookOpen, Check, CheckCircle2, ChevronRight, Clock3, FileCheck2, FileText, LayoutDashboard, Plus, Printer, Search, ShieldCheck, Sparkles, TriangleAlert, UserRoundCheck, X } from 'lucide-react';
import { api } from './api';
import type { AuditEvent, Brief, ResearchRequest, Role } from './types';
import { analytics } from './data/marketSignals';

const emptyForm: ResearchRequest = { market: '', geography: '', objective: '', period: '2025–2030' };

function App() {
  const [briefs, setBriefs] = useState<Brief[]>([]);
  const [selected, setSelected] = useState<Brief | null>(null);
  const [role, setRole] = useState<Role>('analyst');
  const [screen, setScreen] = useState<'dashboard'|'brief'>('dashboard');
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [audit, setAudit] = useState<AuditEvent[]>([]);
  const [showAudit, setShowAudit] = useState(false);

  useEffect(() => { api.list().then(data => { setBriefs(data); setSelected(data[0] ?? null); }).catch(e => setError(e.message)); }, []);
  const evidence = useMemo(() => selected ? {
    coverage: Math.round(selected.claims.filter(c => c.sourceIds.length).length / selected.claims.length * 100),
    primary: selected.sources.filter(s => s.tier === 'primary').length,
    flagged: selected.claims.filter(c => c.verification !== 'verified').length
  } : null, [selected]);

  function openBrief(brief: Brief) { setSelected(brief); setScreen('brief'); window.scrollTo(0, 0); }
  async function generate(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError('');
    try { const brief = await api.research(form); setBriefs(v => [brief, ...v]); setSelected(brief); setModal(false); setScreen('brief'); setForm(emptyForm); }
    catch (e) { setError(e instanceof Error ? e.message : 'Could not generate brief'); }
    finally { setBusy(false); }
  }
  async function changeStatus(status: Brief['status']) {
    if (!selected) return; setBusy(true);
    try { const updated = await api.setStatus(selected.id, status, role === 'reviewer' ? 'Aarav · Reviewer' : 'Isha · Analyst'); setSelected(updated); setBriefs(v => v.map(b => b.id === updated.id ? updated : b)); }
    catch (e) { setError(e instanceof Error ? e.message : 'Update failed'); } finally { setBusy(false); }
  }
  async function openAudit() { if (!selected) return; setAudit(await api.audit(selected.id)); setShowAudit(true); }

  return <div className="app-shell">
    <aside className="sidebar no-print">
      <button className="brand" onClick={() => setScreen('dashboard')}><span className="brand-mark"><Sparkles size={18}/></span><span>briefly<span className="dot">.</span></span></button>
      <nav>
        <button className={screen === 'dashboard' ? 'active' : ''} onClick={() => setScreen('dashboard')}><LayoutDashboard/> Workspace</button>
        <button className={screen === 'brief' ? 'active' : ''} onClick={() => selected && setScreen('brief')}><FileText/> Current brief</button>
        <button onClick={() => selected && openAudit()}><Activity/> Audit trail</button>
      </nav>
      <div className="sidebar-card"><ShieldCheck/><strong>Evidence protocol</strong><p>Every figure needs a source. Every release needs a reviewer.</p><span>System armed <Check size={13}/></span></div>
      <div className="user"><div className="avatar">{role === 'analyst' ? 'IS' : 'AR'}</div><div><strong>{role === 'analyst' ? 'Isha Shaligram' : 'Aarav Rao'}</strong><small>{role === 'analyst' ? 'Research analyst' : 'Senior reviewer'}</small></div></div>
    </aside>

    <main>
      <header className="topbar no-print"><div className="breadcrumb">Research studio <ChevronRight/> <span>{screen === 'dashboard' ? 'Workspace' : selected?.market}</span></div><div className="top-actions"><div className="role-switch"><button className={role==='analyst'?'selected':''} onClick={()=>setRole('analyst')}>Analyst</button><button className={role==='reviewer'?'selected':''} onClick={()=>setRole('reviewer')}>Reviewer</button></div><button className="icon-button"><Search/></button><button className="primary small" onClick={()=>setModal(true)}><Plus/> New brief</button></div></header>
      {error && <div className="toast no-print"><TriangleAlert/><span>{error}</span><button onClick={()=>setError('')}><X/></button></div>}

      {screen === 'dashboard' ? <section className="page dashboard">
        <div className="hero-row"><div><span className="eyebrow">RESEARCH OPERATING SYSTEM / 01</span><h1>Signal in.<br/><em>Decisions out.</em></h1><p>A rigorous intelligence workspace that converts fragmented market evidence into concise, source-linked briefs built for scrutiny.</p><div className="hero-actions"><button className="primary" onClick={()=>setModal(true)}><Sparkles/> Start intelligence run</button><button className="secondary" onClick={()=>briefs[0]&&openBrief(briefs[0])}><BookOpen/> Open field report</button></div></div><div className="quality-orbit"><div className="orbit-ring"><div className="score"><strong>92</strong><span>TRUST<br/>INDEX</span></div><span className="orbit-item one"><CheckCircle2/> GROUNDED</span><span className="orbit-item two"><ShieldCheck/> VERIFIED</span><span className="orbit-item three"><UserRoundCheck/> REVIEWED</span></div></div></div>
        <div className="metric-grid"><article><span className="metric-icon purple"><FileText/></span><div><strong>{briefs.length}</strong><small>Active briefs</small></div><span className="trend">+1 this week</span></article><article><span className="metric-icon green"><CheckCircle2/></span><div><strong>100%</strong><small>Citation coverage</small></div><span className="trend good">All claims linked</span></article><article><span className="metric-icon amber"><Clock3/></span><div><strong>1</strong><small>Awaiting review</small></div><span className="trend warn">Action needed</span></article></div>
        <div className="analytics-head"><div><span className="eyebrow">SYNTHETIC MARKET SIGNALS / SEEDED DATASET</span><h2>India EV pulse</h2><p>{analytics.totalSignals} reproducible observations · Q1 2024–Q4 2025 · demonstration data only</p></div><div className="analysis-kpis"><span><b>{(analytics.totalRegistrations/1_000_000).toFixed(2)}M</b> modelled registrations</span><span><b>{analytics.averageGrowth.toFixed(1)}%</b> mean growth</span><span><b>{Math.round(analytics.averageReadiness)}</b> readiness index</span></div></div>
        <div className="analysis-grid">
          <article className="trend-chart"><div className="chart-title"><span>01</span><div><h3>Registration momentum</h3><p>Quarterly modelled volume</p></div></div><div className="bars">{analytics.quarterly.map((point,index)=>{const max=Math.max(...analytics.quarterly.map(x=>x.value));return <div className="bar-column" key={point.label}><span>{index===analytics.quarterly.length-1?`${Math.round(point.value/1000)}K`:''}</span><i style={{height:`${Math.max(12,point.value/max*100)}%`}}></i><small>{point.label}</small></div>})}</div>
          </article>
          <article className="segment-chart"><div className="chart-title"><span>02</span><div><h3>Segment mix</h3><p>Share of modelled volume</p></div></div><div className="segment-stack">{analytics.segments.map((item,index)=>{const total=analytics.segments.reduce((s,x)=>s+x.value,0);const pct=item.value/total*100;return <div key={item.label} className={`segment-row s${index}`}><div><span>{item.label}</span><b>{pct.toFixed(0)}%</b></div><i><em style={{width:`${pct}%`}}></em></i></div>})}</div></article>
          <article className="quality-chart"><div className="chart-title"><span>03</span><div><h3>Evidence composition</h3><p>Source and confidence mix</p></div></div><div className="donut-row"><div className="donut" style={{background:`conic-gradient(#c9ff65 0 ${analytics.confidence[0].value/analytics.totalSignals*360}deg,#51e5b4 0 ${(analytics.confidence[0].value+analytics.confidence[1].value)/analytics.totalSignals*360}deg,#fb6e52 0)`}}><span><b>{Math.round(analytics.confidence[0].value/analytics.totalSignals*100)}%</b> high confidence</span></div><div className="source-list">{analytics.sources.map(item=><div key={item.label}><span>{item.label}</span><b>{item.value}</b></div>)}</div></div></article>
        </div>
        <div className="section-heading"><div><span className="eyebrow">YOUR WORK</span><h2>Recent briefs</h2></div><button className="text-button">View all <ArrowUpRight/></button></div>
        <div className="brief-list">{briefs.map(brief => <button className="brief-card" key={brief.id} onClick={()=>openBrief(brief)}><div className="brief-thumbnail"><span>{brief.geography}</span><FileText/></div><div className="brief-info"><span className={`status ${brief.status}`}>{brief.status.replace('_',' ')}</span><h3>{brief.title}</h3><p>{brief.subtitle}</p><div className="metadata"><span><CheckCircle2/> {brief.claims.filter(c=>c.sourceIds.length).length}/{brief.claims.length} claims cited</span><span><BookOpen/> {brief.sources.length} sources</span><span><Clock3/> Updated today</span></div></div><ChevronRight className="card-arrow"/></button>)}</div>
      </section> : selected && evidence ? <section className="page brief-page">
        <div className="brief-toolbar no-print"><button className="back" onClick={()=>setScreen('dashboard')}>← All briefs</button><div><button className="secondary compact" onClick={openAudit}><Activity/> History</button><button className="secondary compact" onClick={()=>window.print()}><Printer/> Export PDF</button>{role === 'analyst' && selected.status==='draft' && <button className="primary compact" disabled={busy} onClick={()=>changeStatus('in_review')}>Send for review</button>}{role === 'reviewer' && selected.status!=='approved' && <button className="primary compact approve" disabled={busy||evidence.flagged>0} title={evidence.flagged ? 'Resolve flagged claims before approval' : ''} onClick={()=>changeStatus('approved')}><FileCheck2/> Approve</button>}</div></div>
        <article className="paper">
          <div className="paper-head"><div><div className="report-label">MARKET INTELLIGENCE · {selected.geography.toUpperCase()} · {selected.period}</div><h1>{selected.title}</h1><p>{selected.subtitle}</p></div><div className="paper-status"><span className={`status ${selected.status}`}>{selected.status.replace('_',' ')}</span><small>Updated 7 Dec 2026</small></div></div>
          <div className="evidence-strip"><div><strong>{evidence.coverage}%</strong><span>Citation coverage</span></div><div><strong>{selected.sources.length}</strong><span>Sources reviewed</span></div><div><strong>{evidence.primary}</strong><span>Primary sources</span></div><div className={evidence.flagged?'flagged':''}><strong>{evidence.flagged}</strong><span>Needs review</span></div></div>
          <section className="summary"><span className="section-number">01</span><div><h2>Executive view</h2><p>{selected.executiveSummary}</p></div></section>
          <div className="brief-columns"><section><span className="section-number">02</span><h2>Evidence ledger</h2><div className="claims">{selected.claims.map((claim, index)=><div className="claim" key={claim.id}><div className="claim-top"><span className={`confidence ${claim.confidence}`}>{claim.confidence}</span>{claim.verification !== 'verified' && <span className="review-flag"><TriangleAlert/> Review</span>}</div><p>{claim.text}{claim.sourceIds.map(id => { const source = selected.sources.find(s=>s.id===id); return source ? <a key={id} href={source.url} target="_blank" rel="noreferrer" className="cite" title={`${source.publisher}: ${source.title}`}>[{index+1}]</a> : null; })}</p>{claim.note && <small>{claim.note}</small>}</div>)}</div></section><aside className="decision-panel"><span className="section-number">03</span><h2>Decision lens</h2><h3>Recommended moves</h3><ol>{selected.keyTakeaways.map(x=><li key={x}>{x}</li>)}</ol><div className="mini-grid"><div><h3>Opportunities</h3>{selected.opportunities.map(x=><span key={x} className="tag positive">{x}</span>)}</div><div><h3>Risks</h3>{selected.risks.map(x=><span key={x} className="tag risk">{x}</span>)}</div></div></aside></div>
          <section className="sources"><span className="section-number">04</span><div><h2>Sources & method</h2><div className="source-grid">{selected.sources.map((s,i)=><a href={s.url} target="_blank" rel="noreferrer" key={s.id}><span>{i+1}</span><div><strong>{s.publisher}</strong><small>{s.title} · {s.publishedAt.slice(0,4)}</small></div><ArrowUpRight/></a>)}</div><p className="method"><strong>Method.</strong> {selected.methodology}</p></div></section>
          <footer><span>Prepared by {selected.author}</span><span>Briefly research studio · Human-reviewed intelligence</span></footer>
        </article>
      </section> : null}
    </main>

    {modal && <div className="modal-backdrop no-print" onMouseDown={e=>e.target===e.currentTarget&&setModal(false)}><div className="modal"><button className="modal-close" onClick={()=>setModal(false)}><X/></button><span className="modal-icon"><Sparkles/></span><span className="eyebrow">NEW RESEARCH</span><h2>What decision are we informing?</h2><p>Be specific. The agent will prioritise primary sources and flag anything it cannot verify.</p><form onSubmit={generate}><label>Market or industry<input required placeholder="e.g. Electric mobility" value={form.market} onChange={e=>setForm({...form,market:e.target.value})}/></label><div className="form-row"><label>Geography<input required placeholder="e.g. India" value={form.geography} onChange={e=>setForm({...form,geography:e.target.value})}/></label><label>Time horizon<input required value={form.period} onChange={e=>setForm({...form,period:e.target.value})}/></label></div><label>Decision objective<textarea required minLength={10} placeholder="Should we enter the fleet financing market, and where should we start?" value={form.objective} onChange={e=>setForm({...form,objective:e.target.value})}/></label><div className="form-note"><ShieldCheck/> Every factual claim will be linked to a source and held for human approval.</div><button className="primary full" disabled={busy}>{busy ? 'Researching the open web…' : <><Sparkles/> Generate evidence-backed brief</>}</button></form></div></div>}
    {showAudit && <div className="drawer-backdrop no-print" onClick={()=>setShowAudit(false)}><aside className="drawer" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowAudit(false)}><X/></button><span className="eyebrow">GOVERNANCE</span><h2>Audit trail</h2><p>Immutable record of research and review actions.</p><div className="timeline">{audit.map(a=><div key={a.id}><span></span><div><strong>{a.action}</strong><p>{a.actor}</p><small>{new Date(a.createdAt).toLocaleString()}</small></div></div>)}</div></aside></div>}
  </div>;
}

export default App;
