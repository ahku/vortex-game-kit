import { describe, expect, it } from 'vitest';
import { readLayerEditor } from '../src/protocol/index.js';

const free = { minPoints: 3, maxPoints: 32, convex: false, withinStage: true, grid: 0.125, maxShapes: 50 };
const convex = { ...free, maxPoints: 8, convex: true };
const base = {
  version: 1,
  stage: { width: ['width'], height: ['height'] },
  pictures: ['pictures'],
  bands: [{ value: 'ground', label: 'Ground' }],
  defaultBand: 'ground',
};
const presets = [{ value: 'a', label: 'A', values: {} }];

describe('free-form shapes (convex: false)', () => {
  it('keeps the declared value on terrain and regions', () => {
    const r = readLayerEditor({
      ...base,
      terrain: { path: ['t'], kinds: [{ value: 'fire', label: 'Fire' }], constraints: free },
      regions: { path: ['r'], presets, constraints: free },
    });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.descriptor.terrain?.constraints.convex).toBe(false);
      expect(r.descriptor.terrain?.constraints.maxPoints).toBe(32);
      expect(r.descriptor.regions?.constraints.convex).toBe(false);
    }
  });
  it('still reads convex: true as before', () => {
    const r = readLayerEditor({ ...base, regions: { path: ['r'], presets, constraints: convex } });
    expect(r.ok && r.descriptor.regions?.constraints.convex).toBe(true);
  });
  it('refuses free shapes for walls, sections and platforms', () => {
    expect(readLayerEditor({ ...base, collisions: { path: ['w'], presets, constraints: free } }).ok).toBe(false);
    expect(
      readLayerEditor({
        ...base,
        sections: { path: ['s'], presets, constraints: free, fields: [{ path: ['title'], label: 'Title', type: 'text' }] },
      }).ok,
    ).toBe(false);
    expect(
      readLayerEditor({
        ...base,
        rectangles: [
          {
            id: 'p',
            label: 'P',
            group: 'P',
            path: ['p'],
            rectangle: { x: 'x', y: 'y', width: 'w', height: 'h' },
            presets,
            constraints: { ...free, minPoints: 4, maxPoints: 4 },
          },
        ],
      }).ok,
    ).toBe(false);
  });
  it('refuses a convex value that is not true or false', () => {
    expect(readLayerEditor({ ...base, regions: { path: ['r'], presets, constraints: { ...free, convex: 'no' } } }).ok).toBe(false);
  });
});
