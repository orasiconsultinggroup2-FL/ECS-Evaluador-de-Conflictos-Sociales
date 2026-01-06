
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useConflict } from '../context/ConflictContext';
import { UserType } from '../types';

const Login: React.FC = () => {
  const { setUser, setConflictInfo } = useConflict();
  const navigate = useNavigate();
  const [identityType, setIdentityType] = useState<UserType>('company');
  const [formData, setFormData] = useState({ 
    name: '', 
    institution: '',
    role: '' 
  });

  const handleEnter = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim()) {
      const finalInstitution = identityType === 'orasi' ? 'ORASI Consulting Group' : formData.institution;
      setUser({ ...formData, institution: finalInstitution, type: identityType });
      setConflictInfo({ gestorResponsable: formData.name });
      navigate('/');
    }
  };

  const rolesByIdentity = {
    orasi: [
      { value: 'Principal Consultant', label: 'Consultor Principal' },
      { value: 'Strategic Analyst', label: 'Analista Estratégico' },
      { value: 'Director', label: 'Director de Proyecto' }
    ],
    company: [
      { value: 'Company Representative', label: 'Representante Empresa' },
      { value: 'Social Manager', label: 'Gerente Social' },
      { value: 'Security Lead', label: 'Jefe de Seguridad' }
    ],
    community: [
      { value: 'Community Leader', label: 'Líder Comunitario' },
      { value: 'Social Representative', label: 'Representante Social' },
      { value: 'Local Authority', label: 'Autoridad Local' }
    ]
  };

  return (
    <div className="fixed inset-0 bg-white dark:bg-[#0a0f14] flex items-center justify-center p-6 z-[100] font-display overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/5 blur-[120px] rounded-full"></div>
      
      <div className="w-full max-w-2xl animate-in fade-in zoom-in-95 duration-700 relative">
        <div className="bg-white dark:bg-[#1a2632] rounded-[48px] shadow-2xl border border-slate-100 dark:border-slate-800/50 p-10 md:p-14 flex flex-col items-center">
          
          <div className="mb-10 text-center flex flex-col items-center w-full">
            <div className="size-24 bg-primary/10 rounded-[32px] flex items-center justify-center mb-8">
              <span className="material-symbols-outlined text-primary text-5xl">analytics</span>
            </div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
              ORASI LAB
            </h1>
            <div className="flex items-center gap-3 mt-4">
              <div className="h-px w-8 bg-primary/30"></div>
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">
                Evaluador de Conflictos Sociales
              </p>
              <div className="h-px w-8 bg-primary/30"></div>
            </div>
          </div>

          <div className="w-full bg-slate-100 dark:bg-slate-900/50 p-1.5 rounded-[24px] mb-8 flex border border-slate-200/50 shadow-inner">
            <button 
              type="button"
              onClick={() => { setIdentityType('company'); setFormData({...formData, role: 'Company Representative'}); }} 
              className={`flex-1 py-3 rounded-[20px] text-[10px] font-black uppercase tracking-widest transition-all ${identityType === 'company' ? 'bg-white dark:bg-slate-800 text-primary shadow-lg' : 'text-slate-400'}`}
            >
              Empresa
            </button>
            <button 
              type="button"
              onClick={() => { setIdentityType('community'); setFormData({...formData, role: 'Community Leader'}); }} 
              className={`flex-1 py-3 rounded-[20px] text-[10px] font-black uppercase tracking-widest transition-all ${identityType === 'community' ? 'bg-white dark:bg-slate-800 text-primary shadow-lg' : 'text-slate-400'}`}
            >
              Comunidad
            </button>
            <button 
              type="button"
              onClick={() => { setIdentityType('orasi'); setFormData({...formData, role: 'Principal Consultant'}); }} 
              className={`flex-1 py-3 rounded-[20px] text-[10px] font-black uppercase tracking-widest transition-all ${identityType === 'orasi' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400'}`}
            >
              ORASI
            </button>
          </div>

          <form onSubmit={handleEnter} className="w-full space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Nombre Completo</label>
                <input required type="text" placeholder="Su nombre" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full h-14 px-6 rounded-[20px] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 outline-none transition-all font-bold text-sm focus:border-primary shadow-inner" />
              </div>
              
              {identityType !== 'orasi' && (
                <div className="space-y-2 animate-in slide-in-from-top-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Institución</label>
                  <input required type="text" placeholder="Entidad" value={formData.institution} onChange={(e) => setFormData({...formData, institution: e.target.value})} className="w-full h-14 px-6 rounded-[20px] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 outline-none font-bold text-sm focus:border-primary shadow-inner" />
                </div>
              )}

              <div className={`${identityType === 'orasi' ? 'md:col-span-1' : 'md:col-span-2'} space-y-2`}>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Cargo o Función</label>
                <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} className="w-full h-14 px-6 rounded-[20px] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 outline-none font-bold text-sm appearance-none cursor-pointer focus:border-primary shadow-inner">
                  {rolesByIdentity[identityType].map(role => (
                    <option key={role.value} value={role.value}>{role.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit" className="w-full h-16 rounded-[24px] bg-primary text-white font-black text-xs uppercase tracking-[0.3em] shadow-xl transition-all hover:scale-[1.02] flex items-center justify-center gap-4 mt-6">
              ACCEDER AL EVALUADOR
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
