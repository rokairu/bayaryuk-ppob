import type { RecipientKind } from './catalog';

export function normalizeRecipient(value: string): string {
  return value.replace(/[^\d]/g, '');
}

export function validateRecipient(value: string, kind: RecipientKind): string | null {
  const digits = normalizeRecipient(value);
  if (!digits) return 'Masukkan nomor tujuan.';
  if (kind === 'phone' && (digits.length < 9 || digits.length > 15)) return 'Nomor ponsel harus berisi 9–15 digit.';
  if (kind === 'customer-id' && (digits.length < 6 || digits.length > 24)) return 'ID pelanggan harus berisi 6–24 digit.';
  return null;
}
