import { describe, expect, it } from 'vitest';
import { createEngine } from '../engine/index.js';
import { ExportBundleSchema } from '../schema/index.js';

const fixture = () =>
  ExportBundleSchema.parse({
    schemaVersion: 1,
    story: {
      schemaVersion: 1,
      id: 'portrait-lighting',
      meta: { title: 'Portrait lighting' },
      languages: { source: 'en', available: ['en'] },
      settings: {
        sceneFadeOutMs: 0,
        sceneFadeInMs: 0,
        sceneGapMs: 0,
        sceneTitleMs: 0,
        lightingPresets: [
          {
            id: 'moon',
            name: 'Moonlight',
            adjust: { brightness: 0.65, temperature: -0.3 },
          },
        ],
      },
      scenes: [
        {
          id: 'scene',
          meta: { title: 'Scene' },
          steps: [
            {
              id: 'a',
              type: 'narration',
              text: 't',
              stage: [
                { op: 'enter', who: 'alice' },
                { op: 'enter', who: 'bob' },
              ],
            },
            {
              id: 'b',
              type: 'narration',
              text: 't',
              stage: [
                {
                  op: 'light',
                  who: 'alice',
                  brightness: 0.65,
                  adjust: { temperature: -0.3, saturation: 0.8, contrast: 1.1 },
                },
              ],
            },
            {
              id: 'c',
              type: 'narration',
              text: 't',
              stage: [{ op: 'expr', who: 'alice', expr: 'smile' }],
            },
          ],
        },
      ],
    },
    strings: {
      en: { schemaVersion: 1, lang: 'en', entries: { t: 'Fixture' } },
    },
    assets: { schemaVersion: 1, assets: {} },
    characters: [
      { id: 'alice', names: { en: 'Alice' }, expressions: {} },
      { id: 'bob', names: { en: 'Bob' }, expressions: {} },
    ],
  });

describe('the packaged portrait-lighting runtime', () => {
  it('keeps grading on one character from its step, across expressions and save restoration', () => {
    const bundle = fixture();
    const engine = createEngine();
    engine.load(bundle);
    engine.start();
    expect(engine.getView()?.stage.portraits.alice?.brightness).toBeUndefined();
    engine.advance();
    const adjusted = engine.getView()!.stage;
    expect(adjusted.portraits.alice).toMatchObject({
      brightness: 0.65,
      adjust: { temperature: -0.3, saturation: 0.8, contrast: 1.1 },
    });
    expect(adjusted.portraits.bob).not.toHaveProperty('brightness');
    engine.advance();
    expect(engine.getView()?.stage.portraits.alice).toMatchObject({
      expr: 'smile',
      adjust: { temperature: -0.3 },
    });
    const restored = createEngine();
    restored.load(bundle);
    restored.restore(engine.snapshot());
    expect(restored.getView()?.stage.portraits).toEqual(engine.getView()?.stage.portraits);
  });
});
