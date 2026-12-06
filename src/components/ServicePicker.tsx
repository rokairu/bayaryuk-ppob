import { services } from '../data/catalog';
import type { ServiceCategory } from '../domain/catalog';

interface Props { selected: ServiceCategory; onSelect: (id: ServiceCategory) => void; }
export function ServicePicker({ selected, onSelect }: Props) {
  return <section aria-labelledby="services-heading"><div className="section-heading"><h2 id="services-heading">Layanan</h2><span>Pilih kategori untuk mengisi detail</span></div><div className="service-grid">{services.map((service) => <button type="button" key={service.id} aria-pressed={selected === service.id} className={selected === service.id ? 'service-card selected' : 'service-card'} onClick={() => onSelect(service.id)}><span className="service-icon">{service.icon}</span><b>{service.id}</b><small>{service.description}</small></button>)}</div></section>;
}
