import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { services } from '../data/catalog';
import { ProductPreviewForm } from '../features/ProductPreviewForm';
import type { ServiceCategory } from '../domain/catalog';

export function ServicesPage({ onToast }: { onToast: (message: string) => void }) {
  const [params,setParams]=useSearchParams();
  const initial = useMemo(()=>services.some(s=>s.id===params.get('pilih'))?params.get('pilih') as ServiceCategory:'Pulsa',[params]);
  return <div className="page-stack catalog-page"><div className="page-heading"><div><span className="eyebrow">KATALOG / 02</span><h1>Pusat layanan</h1><p>Pilih kategori untuk menyiapkan pratinjau lokal.</p></div><span className="catalog-count"><b>0{services.length}</b><small>KATEGORI</small></span></div>
    <div className="catalog-hero"><div><span className="eyebrow">SEMUA DALAM SATU RUANG</span><h2>Kebutuhan digital,<br/><em>tanpa pindah-pindah.</em></h2><p>Nominal dan biaya pada halaman ini sekadar data contoh.</p></div><div className="catalog-hero-art"><span>▦</span><i>✳</i><small>UTILITY<br/>DIRECTORY</small></div></div>
    <div className="catalog-columns"><section className="catalog-list"><div className="section-header"><div><span className="eyebrow">PILIHAN KATEGORI</span><h2>Katalog layanan</h2></div><span className="faux-search">⌕ <span>Jelajahi kategori</span></span></div><div className="catalog-grid">{services.map((service,index)=><button key={service.id} className="catalog-card" onClick={()=>setParams({pilih:service.id})}><span className={`catalog-icon service-color-${index%4}`}>{service.icon}</span><span className="catalog-card-copy"><b>{service.id}</b><small>{service.description}</small><i>Data katalog contoh</i></span><span className="catalog-arrow">↗</span></button>)}</div><div className="catalog-footnote"><span>i</span> Katalog ini belum terhubung dengan penyedia layanan.</div></section>
    <aside className="catalog-order"><div className="order-heading"><span className="eyebrow">SANDBOX FORM</span><h2>Isi pratinjau</h2><p>Bukan halaman checkout. Tidak ada order dibuat.</p></div><ProductPreviewForm key={initial} initialService={initial} onToast={onToast}/><Link to="/aktivitas" className="catalog-history-link">Aktivitas simulasi <span>↗</span></Link></aside></div>
  </div>;
}
