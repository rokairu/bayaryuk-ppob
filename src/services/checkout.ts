import type { ProductOption, ServiceCategory } from '../domain/catalog';
import { normalizeRecipient } from '../domain/recipient';

export interface LocalPreview {
  service: ServiceCategory;
  product: ProductOption;
  recipient: string;
  total: number;
  fee: number;
  createdAt: string;
}

/** Prepare a local display model only. No order/payment/network operation occurs here. */
export function createLocalPreview(service: ServiceCategory, product: ProductOption, recipient: string, now = new Date()): LocalPreview {
  return {
    service,
    product,
    recipient: normalizeRecipient(recipient),
    total: product.amount + product.fee,
    fee: product.fee,
    createdAt: now.toISOString(),
  };
}
