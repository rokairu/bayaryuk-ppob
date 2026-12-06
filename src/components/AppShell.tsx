import type { ReactNode } from 'react';
import { Brand } from './Brand';

const links = [
  { id: 'beranda', icon: '⌂', label: 'Beranda' },
  { id: 'transaksi', icon: '＋', label: 'Bayar & Beli' },
  { id: 'riwayat', icon: '◷', label: 'Riwayat' },
  { id: 'promo', icon: '◇', label: 'Promo' },
];

interface Props { children: ReactNode; active: string; onNavigate: (id: string) => void; onToast: (message: string) => void; }

export function AppShell({ children, active, onNavigate, onToast }: Props) {
  return <div className="app-shell">
    <aside className="sidebar">
      <Brand />
      <p className="nav-caption">MENU UTAMA</p>
      <nav className="side-nav" aria-label="Menu utama">{links.map((item) => <button key={item.id} className={active === item.id ? 'nav-item active' : 'nav-item'} onClick={() => onNavigate(item.id)}><span>{item.icon}</span>{item.label}</button>)}</nav>
      <p className="nav-caption account-caption">AKUN</p>
      <nav className="side-nav"><button className="nav-item" onClick={() => onToast('Profil akun belum tersedia di fondasi ini.')}>◉ <span>Profil Saya</span></button><button className="nav-item" onClick={() => onToast('Pengaturan akun belum dikonfigurasi.')}>⚙ <span>Pengaturan</span></button><button className="nav-item" onClick={() => onToast('Pusat bantuan belum dikonfigurasi.')}>? <span>Pusat Bantuan</span></button></nav>
      <div className="sidebar-bottom"><div className="mode-note"><b>Pratinjau UI</b>Integrasi transaksi dan pembayaran belum dibuat.</div><div className="user-chip"><span className="avatar">BY</span><span><b>Pengguna</b><small>Ruang akun</small></span></div></div>
    </aside>
    <main className="main-area"><header className="topbar"><div className="breadcrumb">BayarYuk <span>/</span> <b>{links.find((x) => x.id === active)?.label ?? 'Beranda'}</b></div><div className="top-actions"><button className="icon-button" aria-label="Bantuan" onClick={() => onToast('Pusat bantuan belum dikonfigurasi.')}>?</button><button className="icon-button" aria-label="Notifikasi" onClick={() => onToast('Notifikasi belum terhubung.')}>♧</button><span className="avatar avatar-small">BY</span></div></header>{children}</main>
    <nav className="mobile-nav" aria-label="Navigasi mobile">{links.map((item) => <button key={item.id} className={active === item.id ? 'mobile-item active' : 'mobile-item'} onClick={() => onNavigate(item.id)}><span>{item.icon}</span>{item.label}</button>)}</nav>
  </div>;
}
