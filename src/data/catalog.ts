import type { ProductOption, ServiceDefinition, ServiceCategory } from '../domain/catalog';

const options = (prefix: string, amounts: number[], fee: number): ProductOption[] => amounts.map((amount) => ({
  id: `${prefix}-${amount}`,
  label: `${prefix} ${amount.toLocaleString('id-ID')}`,
  amount,
  fee,
}));

export const services: ServiceDefinition[] = [
  { id: 'Pulsa', icon: '📱', description: 'Isi ulang seluler', recipientLabel: 'Nomor ponsel', recipientPlaceholder: '812 3456 7890', recipientKind: 'phone', products: options('Pulsa', [5000, 10000, 25000, 50000, 100000, 200000], 1500) },
  { id: 'Paket Data', icon: '🌐', description: 'Paket internet', recipientLabel: 'Nomor ponsel', recipientPlaceholder: '812 3456 7890', recipientKind: 'phone', products: [
    { id: 'data-1gb', label: '1 GB · 1 hari', amount: 8000, fee: 1500 }, { id: 'data-3gb', label: '3 GB · 7 hari', amount: 18000, fee: 1500 },
    { id: 'data-6gb', label: '6 GB · 30 hari', amount: 35000, fee: 1500 }, { id: 'data-12gb', label: '12 GB · 30 hari', amount: 58000, fee: 1500 },
    { id: 'data-20gb', label: '20 GB · 30 hari', amount: 85000, fee: 1500 }, { id: 'data-50gb', label: '50 GB · 30 hari', amount: 125000, fee: 1500 },
  ] },
  { id: 'Token Listrik', icon: '⚡', description: 'Prabayar PLN', recipientLabel: 'Nomor meter / ID pelanggan', recipientPlaceholder: 'Masukkan ID pelanggan', recipientKind: 'customer-id', products: options('Token', [20000, 50000, 100000, 200000, 500000, 1000000], 2000) },
  { id: 'Tagihan Listrik', icon: '💡', description: 'Pascabayar PLN', recipientLabel: 'Nomor meter / ID pelanggan', recipientPlaceholder: 'Masukkan ID pelanggan', recipientKind: 'customer-id', products: options('Tagihan', [50000, 100000, 250000, 500000, 750000, 1000000], 2500) },
  { id: 'Air PDAM', icon: '💧', description: 'Tagihan air', recipientLabel: 'Nomor pelanggan PDAM', recipientPlaceholder: 'Masukkan nomor pelanggan', recipientKind: 'customer-id', products: options('Tagihan', [35000, 75000, 125000, 200000, 350000, 500000], 2500) },
  { id: 'BPJS Kesehatan', icon: '🩺', description: 'Iuran kesehatan', recipientLabel: 'Nomor virtual account', recipientPlaceholder: 'Masukkan nomor virtual account', recipientKind: 'customer-id', products: options('Iuran', [150000, 300000, 450000, 600000, 750000, 900000], 2500) },
];

export function findService(id: ServiceCategory): ServiceDefinition {
  const service = services.find((item) => item.id === id);
  if (!service) throw new Error(`Kategori layanan tidak ditemukan: ${id}`);
  return service;
}
