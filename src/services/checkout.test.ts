import { describe, expect, it } from 'vitest';
import { createLocalPreview } from './checkout';

describe('local preview', () => {
  it('builds a display-only total and normalizes destination', () => {
    const preview = createLocalPreview('Pulsa', { id: 'test', label: 'Pulsa 10.000', amount: 10000, fee: 1500 }, '+62 812-3456-7890', new Date('2026-01-01T00:00:00.000Z'));
    expect(preview.total).toBe(11500);
    expect(preview.recipient).toBe('6281234567890');
    expect(preview.createdAt).toBe('2026-01-01T00:00:00.000Z');
  });
});
