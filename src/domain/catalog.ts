export type ServiceCategory = 'Pulsa' | 'Paket Data' | 'Token Listrik' | 'Tagihan Listrik' | 'Air PDAM' | 'BPJS Kesehatan';
export type RecipientKind = 'phone' | 'customer-id';

export interface ProductOption {
  id: string;
  label: string;
  amount: number;
  fee: number;
}

export interface ServiceDefinition {
  id: ServiceCategory;
  icon: string;
  description: string;
  recipientLabel: string;
  recipientPlaceholder: string;
  recipientKind: RecipientKind;
  products: ProductOption[];
}
