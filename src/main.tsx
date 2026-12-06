import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppShell } from './components/AppShell';
import { Toast } from './components/Toast';
import { Dashboard } from './features/Dashboard';
import './styles/app.css';

function App() {
  const [active, setActive] = React.useState('beranda');
  const [message, setMessage] = React.useState('');
  const toastRef = React.useRef<number | undefined>(undefined);
  function showToast(next: string) { setMessage(next); window.clearTimeout(toastRef.current); toastRef.current = window.setTimeout(() => setMessage(''), 3200); }
  function navigate(id: string) {
    if (id === 'promo') { showToast('Promo belum disiapkan.'); return; }
    setActive(id);
    document.getElementById(id === 'riwayat' ? 'activity' : id === 'transaksi' ? 'purchase-form' : 'beranda')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  return <><AppShell active={active} onNavigate={navigate} onToast={showToast}><Dashboard onToast={showToast} /></AppShell><Toast message={message} /></>;
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
