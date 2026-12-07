import { describe, expect, it } from 'vitest';
import type { Brief } from '../types';

export function evidenceCoverage(brief: Pick<Brief, 'claims'>) {
  if (!brief.claims.length) return 0;
  return Math.round(brief.claims.filter(c => c.sourceIds.length > 0).length / brief.claims.length * 100);
}

describe('evidence policy', () => {
  it('reports full citation coverage', () => expect(evidenceCoverage({ claims: [
    { id:'1', text:'a', sourceIds:['s1'], confidence:'high', verification:'verified' },
    { id:'2', text:'b', sourceIds:['s2'], confidence:'medium', verification:'review' }
  ] })).toBe(100));
  it('does not hide unsupported claims', () => expect(evidenceCoverage({ claims: [
    { id:'1', text:'a', sourceIds:[], confidence:'low', verification:'unsupported' }
  ] })).toBe(0));
});
