export type SignalSegment = 'Two-wheelers' | 'Three-wheelers' | 'Passenger EVs' | 'Commercial fleets';
export type SignalSource = 'Government' | 'Industry body' | 'Company filing' | 'Research institute';

export interface MarketSignal {
  id: string;
  quarter: string;
  segment: SignalSegment;
  sourceType: SignalSource;
  registrations: number;
  growthPct: number;
  confidence: 'High' | 'Medium' | 'Low';
  chargingReadiness: number;
}

// Mulberry32 makes the synthetic dataset random-looking but reproducible for demos and tests.
function seededRandom(seed: number) {
  return () => {
    let value = seed += 0x6D2B79F5;
    value = Math.imul(value ^ value >>> 15, value | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}

const random = seededRandom(20261207);
const quarters = ['Q1 24', 'Q2 24', 'Q3 24', 'Q4 24', 'Q1 25', 'Q2 25', 'Q3 25', 'Q4 25'];
const segments: SignalSegment[] = ['Two-wheelers', 'Three-wheelers', 'Passenger EVs', 'Commercial fleets'];
const sources: SignalSource[] = ['Government', 'Industry body', 'Company filing', 'Research institute'];
const base = { 'Two-wheelers': 51000, 'Three-wheelers': 23000, 'Passenger EVs': 12000, 'Commercial fleets': 7000 };

export const marketSignals: MarketSignal[] = quarters.flatMap((quarter, quarterIndex) =>
  segments.flatMap((segment, segmentIndex) => Array.from({ length: 4 }, (_, sampleIndex) => {
    const trend = 1 + quarterIndex * (0.075 + segmentIndex * 0.008);
    const noise = 0.84 + random() * 0.32;
    return {
      id: `SIG-${String(quarterIndex * 16 + segmentIndex * 4 + sampleIndex + 1).padStart(3, '0')}`,
      quarter,
      segment,
      sourceType: sources[(quarterIndex + segmentIndex + sampleIndex) % sources.length],
      registrations: Math.round(base[segment] * trend * noise / 4),
      growthPct: Number((4 + quarterIndex * 1.7 + random() * 12).toFixed(1)),
      confidence: random() > .72 ? 'Medium' : random() > .12 ? 'High' : 'Low',
      chargingReadiness: Math.round(42 + quarterIndex * 4.2 + random() * 18)
    };
  }))
);

export const analytics = {
  totalSignals: marketSignals.length,
  totalRegistrations: marketSignals.reduce((sum, row) => sum + row.registrations, 0),
  averageGrowth: marketSignals.reduce((sum, row) => sum + row.growthPct, 0) / marketSignals.length,
  averageReadiness: marketSignals.reduce((sum, row) => sum + row.chargingReadiness, 0) / marketSignals.length,
  quarterly: quarters.map(quarter => ({
    label: quarter,
    value: marketSignals.filter(row => row.quarter === quarter).reduce((sum, row) => sum + row.registrations, 0)
  })),
  segments: segments.map(segment => ({
    label: segment,
    value: marketSignals.filter(row => row.segment === segment).reduce((sum, row) => sum + row.registrations, 0)
  })),
  sources: sources.map(source => ({ label: source, value: marketSignals.filter(row => row.sourceType === source).length })),
  confidence: (['High', 'Medium', 'Low'] as const).map(level => ({ label: level, value: marketSignals.filter(row => row.confidence === level).length }))
};
