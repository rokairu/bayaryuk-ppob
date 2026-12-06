import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { Toast } from './components/Toast';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ActivityPage, type SessionActivity } from './pages/ActivityPage';
import { PromoPage } from './pages/PromoPage';
import { ProfilePage } from './pages/ProfilePage';
import { SessionContext } from './app/SessionContext';
import './styles/app.css';

function ScrollToTop(){const {pathname}=useLocation();React.useEffect(()=>{window.scrollTo({top:0,behavior:'smooth'})},[pathname]);return null}
function App(){const [message,setMessage]=React.useState('');const [activities,setActivities]=React.useState<SessionActivity[]>([]);const toastRef=React.useRef<number|undefined>(undefined);function showToast(text:string){setMessage(text);window.clearTimeout(toastRef.current);toastRef.current=window.setTimeout(()=>setMessage(''),3400)}return <HashRouter><ScrollToTop/><SessionContext.Provider value={{addActivity:(item)=>setActivities((previous)=>[item,...previous])}}><AppShell onToast={showToast}><Routes><Route path="/" element={<HomePage onToast={showToast}/>}/><Route path="/layanan" element={<ServicesPage onToast={showToast}/>}/><Route path="/aktivitas" element={<ActivityPage items={activities}/>}/><Route path="/promo" element={<PromoPage/>}/><Route path="/profil" element={<ProfilePage itemCount={activities.length}/>}/><Route path="*" element={<HomePage onToast={showToast}/>}/></Routes></AppShell><Toast message={message}/></SessionContext.Provider></HashRouter>}
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
