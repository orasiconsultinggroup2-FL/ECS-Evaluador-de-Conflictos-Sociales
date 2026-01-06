
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../constants';
import { useConflict } from '../context/ConflictContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, logout } = useConflict();
  const location = useLocation();

  const handleLogout = () => {
    logout();
  };

  const filteredNavItems = NAV_ITEMS.filter(item => {
    if (!item.minRole) return true;
    if (user?.type === 'orasi') return true;
    return false;
  });

  return (
    <div className="flex h-screen w-full bg-slate-50 dark:bg-background-dark text-text-main dark:text-slate-100 transition-colors duration-300 overflow-hidden font-display">
      <aside className={`${sidebarOpen ? 'w-80' : 'w-24'} h-full bg-white dark:bg-[#1a2632] border-r border-slate-200 dark:border-slate-800 flex flex-col flex-shrink-0 transition-all duration-300 z-30 shadow-2xl`}>
        <div className={`p-8 flex flex-col items-center pb-10 ${!sidebarOpen ? 'px-2' : ''}`}>
          <div className="w-full flex justify-center mb-6">
            <Link to="/" className="flex flex-col items-center gap-2">
              <div className="size-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-3xl">analytics</span>
              </div>
            </Link>
          </div>
          
          {sidebarOpen && (
            <div className="flex flex-col items-center animate-in fade-in duration-500 w-full">
              <h1 className="text-slate-900 dark:text-white text-[11px] font-black leading-tight tracking-[0.2em] uppercase text-center opacity-70">
                ORASI LAB
              </h1>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1 text-center">Evaluador de Conflictos</p>
              <div className="h-0.5 w-10 mt-4 rounded-full bg-primary/40"></div>
            </div>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-2 space-y-1 no-scrollbar">
          {filteredNavItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all ${
                  isActive 
                    ? `bg-primary text-white shadow-xl shadow-primary/20 scale-[1.02]` 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <span className={`material-symbols-outlined text-[22px] ${isActive ? 'icon-filled' : ''}`}>
                  {item.icon}
                </span>
                {sidebarOpen && <span className="text-[12px] font-bold tracking-tight">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-6 border-t border-slate-100 dark:border-slate-800">
          <button 
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex w-full items-center justify-center gap-3 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 text-slate-400 hover:text-primary transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">{sidebarOpen ? 'keyboard_double_arrow_left' : 'keyboard_double_arrow_right'}</span>
            {sidebarOpen && <span className="text-[9px] font-black uppercase tracking-widest">Colapsar Menú</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden relative">
        <header className="w-full h-24 bg-white/80 dark:bg-[#1a2632]/80 backdrop-blur-2xl border-b border-slate-200 dark:border-slate-800 px-12 flex items-center justify-between z-20">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1.5">Identidad</span>
              <p className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tighter">
                {user?.type === 'orasi' ? 'ORASI Consulting Group' : user?.institution}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-end">
              <p className="text-sm font-black text-slate-900 dark:text-white leading-none tracking-tight">{user?.name}</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1.5">{user?.role}</p>
            </div>
            
            <div className="h-10 w-[1px] bg-slate-200 dark:bg-slate-800"></div>

            <button 
              type="button"
              onClick={handleLogout}
              className="group flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-red-50 hover:bg-red-600 dark:bg-red-500/10 dark:hover:bg-red-600 text-red-600 hover:text-white dark:text-red-400 dark:hover:text-white font-black text-[12px] uppercase tracking-[0.2em] transition-all border border-red-100 dark:border-red-500/10 shadow-md active:scale-95"
            >
              SALIR
              <span className="material-symbols-outlined text-[20px] group-hover:icon-filled">logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-12 no-scrollbar bg-slate-50/50 dark:bg-background-dark/50">
          <div className="max-w-[1500px] mx-auto pb-24">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
