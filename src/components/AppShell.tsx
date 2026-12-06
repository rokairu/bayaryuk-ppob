import type { ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Brand } from './Brand';

const links = [
  { to: '/', icon: '⌂', label: 'Beranda', end: true },
  { to: '/layanan', icon: '▦', label: 'Layanan' },
  { to: '/aktivitas', icon: '◷', label: 'Aktivitas' },
  { to: '/promo', icon: '✳', label: 'Promo' },
];

interface Props { children: ReactNode; onToast: (message: string) => void; }
export function AppShell({ children, onToast }: Props) {
  const location = useLocation();
  const current = links.find((link) => link.end ? location.pathname === '/' : location.pathname.startsWith(link.to));
  return <div className="app-frame">
    <aside className="sidebar">
      <Brand />
      <div className="workspace-badge"><span className="workspace-dot"/> RUANG DEMO <span className="chevron">⌄</span></div>
      <p className="nav-caption">WORKSPACE</p>
      <nav className="side-nav" aria-label="Navigasi utama">{links.map((item) => <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}><span className="nav-icon">{item.icon}</span><span>{item.label}</span></NavLink>)}</nav>
      <p className="nav-caption account-caption">AKUN</p>
      <NavLink to="/profil" className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}><span className="nav-icon">◉</span><span>Profil saya</span></NavLink>
      <button className="nav-item" onClick={() => onToast('Preferensi notifikasi hanya contoh dan belum terhubung.')}><span className="nav-icon">⚙</span><span>Preferensi</span></button>
      <div className="sidebar-bottom"><div className="sidebar-note"><span className="note-mark">i</span><p><b>Mode pratinjau</b><small>Tak ada order, saldo aktual, atau pembayaran.</small></p></div><NavLink to="/profil" className="profile-chip"><span className="avatar">BY</span><span><b>Pengguna demo</b><small>Akun lokal</small></span><span className="more">•••</span></NavLink></div>
    </aside>
    <main className="main-area"><header className="topbar"><div className="topbar-left"><NavLink className="mobile-brand" to="/"><span className="brand-mark">B</span></NavLink><div className="breadcrumb">BayarYuk <span>/</span> <b>{current?.label ?? 'Profil saya'}</b></div></div><div className="top-actions"><span className="demo-pill"><i/> Lingkungan demo</span><button className="icon-button" aria-label="Notifikasi" onClick={() => onToast('Belum ada notifikasi di lingkungan demo.')}>♧<i className="notification-dot"/></button><NavLink to="/profil" className="avatar avatar-small" aria-label="Buka profil">BY</NavLink></div></header><div className="main-content">{children}</div></main>
    <nav className="mobile-nav" aria-label="Navigasi mobile">{links.map((item) => <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `mobile-item${isActive ? ' active' : ''}`}><span>{item.icon}</span>{item.label}</NavLink>)}<NavLink to="/profil" className={({ isActive }) => `mobile-item${isActive ? ' active' : ''}`}><span>◉</span>Profil</NavLink></nav>
  </div>;
}
