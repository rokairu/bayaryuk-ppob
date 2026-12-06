import { describe, expect, it } from 'vitest';
import { normalizeRecipient, validateRecipient } from './recipient';

describe('recipient validation', () => {
  it('normalizes spaces and punctuation', () => expect(normalizeRecipient('+62 812-3456')).toBe('628123456'));
  it('requires a valid phone length', () => {
    expect(validateRecipient('8123456789', 'phone')).toBeNull();
    expect(validateRecipient('123', 'phone')).not.toBeNull();
  });
  it('accepts a plausible customer id without contacting a provider', () => {
    expect(validateRecipient('12345678', 'customer-id')).toBeNull();
  });
});
