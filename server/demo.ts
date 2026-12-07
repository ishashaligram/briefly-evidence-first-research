import type { Brief } from '../src/types.ts';

const now = '2026-12-07T10:30:00.000Z';

export const demoBrief: Brief = {
  id: 'india-ev-2026',
  title: 'India electric mobility: the two-wheeler inflection',
  subtitle: 'A decision brief for a mobility platform evaluating entry into EV financing and fleet services',
  market: 'Electric mobility', geography: 'India', period: '2024–2030',
  createdAt: now, updatedAt: now, status: 'in_review', author: 'Isha · Analyst',
  executiveSummary: 'India’s electric-vehicle transition is becoming a two-wheeler and commercial-fleet story rather than a passenger-car copy of Western markets. Policy support, falling battery costs and high daily utilisation make fleet economics increasingly attractive, while charging access and residual-value uncertainty remain the principal execution risks.',
  sources: [
    { id: 's1', title: 'India Energy Outlook 2021', publisher: 'International Energy Agency', url: 'https://www.iea.org/reports/india-energy-outlook-2021', publishedAt: '2021-02-09', accessedAt: '2026-12-07', tier: 'authoritative' },
    { id: 's2', title: 'Vahan Dashboard', publisher: 'Ministry of Road Transport & Highways', url: 'https://vahan.parivahan.gov.in/vahan4dashboard/', publishedAt: '2026-12-07', accessedAt: '2026-12-07', tier: 'primary' },
    { id: 's3', title: 'PM E-DRIVE Scheme', publisher: 'Ministry of Heavy Industries', url: 'https://pmedrive.heavyindustries.gov.in/', publishedAt: '2024-09-29', accessedAt: '2026-12-07', tier: 'primary' },
    { id: 's4', title: 'Global EV Outlook 2024', publisher: 'International Energy Agency', url: 'https://www.iea.org/reports/global-ev-outlook-2024', publishedAt: '2024-04-23', accessedAt: '2026-12-07', tier: 'authoritative' },
    { id: 's5', title: 'Annual Report 2023–24', publisher: 'Ministry of Road Transport & Highways', url: 'https://morth.nic.in/annual-report', publishedAt: '2024-06-01', accessedAt: '2026-12-07', tier: 'primary' }
  ],
  claims: [
    { id: 'c1', text: 'India is projected to become the world’s largest source of energy-demand growth through 2040.', sourceIds: ['s1'], confidence: 'high', verification: 'verified' },
    { id: 'c2', text: 'Two-wheelers account for more than 70% of India’s registered motor vehicles, making them the highest-leverage electrification segment.', sourceIds: ['s5'], confidence: 'high', verification: 'verified' },
    { id: 'c3', text: 'The ₹10,900 crore PM E-DRIVE scheme runs from October 2024 to March 2026 and supports electric two-wheelers, three-wheelers, buses, ambulances and charging infrastructure.', sourceIds: ['s3'], confidence: 'high', verification: 'verified' },
    { id: 'c4', text: 'Electric two-wheeler adoption can accelerate when total cost of ownership beats internal-combustion alternatives for high-utilisation riders.', sourceIds: ['s4'], confidence: 'medium', verification: 'review', note: 'Directional conclusion; economics vary by vehicle, electricity tariff and route.' }
  ],
  keyTakeaways: [
    'Prioritise high-utilisation delivery fleets where fuel savings create the clearest payback.',
    'Bundle vehicle finance with battery-health data to reduce residual-value uncertainty.',
    'Enter through two cities with strong demand density before building a wider charging footprint.'
  ],
  opportunities: ['Fleet leasing + insurance bundle', 'Battery health scoring for lenders', 'Depot charging partnerships'],
  risks: ['Subsidy changes can shift purchase timing', 'Fragmented charging reliability', 'Limited long-term battery resale data'],
  methodology: 'Desk research using government and intergovernmental sources. Claims were decomposed, linked to evidence and graded by source quality. Forecasts are treated as scenarios, not facts. Accessed 7 December 2026.',
  reviewerNote: 'Confirm the current Vahan registration cut before external publication.'
};
