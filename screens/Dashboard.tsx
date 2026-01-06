
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useConflict } from '../context/ConflictContext';
import { ViabilityStatus } from '../types';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { conflictInfo, incidents, actors, resetAll, calculateProgress, user } = useConflict();

  const handleAddNew = () => {
    resetAll();
    navigate('/identification');
  };

  const progress = calculateProgress();
  const hasData = conflictInfo.title.trim() !== '';

  const getStatusColor = (status: ViabilityStatus) => {
    switch(status) {
      case ViabilityStatus.ACCEPTED: return 'bg-emerald-500';
      case ViabilityStatus.REJECTED: return 'bg-red-500';
      case ViabilityStatus.NEED_INFO: return 'bg-orange-500';
      default: return 'bg-slate-400';
    }
  };

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-slate-900 dark:text-white text-3xl font-black tracking-tight">
            Panel de Recolección y Análisis
          </h2>
          <p className="text-slate-500 font-medium flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">verified_user</span>
            {user?.name} | {user?.type === 'orasi' ? 'ORASI Consulting Group' : user?.institution}
          </p>
        </div>
        {(user?.type === 'orasi' || !hasData) && (
          <button onClick={handleAddNew} className="flex items-center justify-center gap-3 rounded-2xl h-14 px-8 bg-primary text-white text-sm font-black shadow-xl shadow-primary/25 transition-all hover:scale-[1.03]">
            <span className="material-symbols-outlined">add_circle</span>
            <span className="uppercase tracking-widest">{hasData ? 'Nueva Evaluación' : 'Empezar Aquí'}</span>
          </button>
        )}
      </div>

      {hasData && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Status del Caso (Solo visible contextualmente) */}
          <div className="lg:col-span-4 bg-slate-900 rounded-[40px] p-8 text-white shadow-2xl">
             <div className="flex items-center justify-between mb-8">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Estado de Evaluación</span>
                <div className={`size-3 rounded-full animate-pulse ${getStatusColor(conflictInfo.viabilityStatus)}`}></div>
             </div>
             <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">
                {user?.type === 'orasi' ? conflictInfo.viabilityStatus : 'Caso en Revisión Técnica'}
             </h3>
             <p className="text-xs text-slate-400 font-medium italic mb-8 leading-relaxed">
               {user?.type === 'orasi' 
                ? (conflictInfo.viabilityReason || "Justificación interna de ORASI para este caso.")
                : "La información vertida está siendo procesada por ORASI Consulting Group para determinar la ruta de acción estratégica."}
             </p>
             {user?.type === 'orasi' && (
               <button onClick={() => navigate('/risk')} className="w-full py-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                 Gestionar Decisión
               </button>
             )}
          </div>

          {/* Estadísticas de Llenado */}
          <div className="lg:col-span-8 bg-white dark:bg-[#1a2632] border border-slate-200 dark:border-slate-800 rounded-[40px] p-8 flex flex-col justify-between shadow-sm">
             <div className="grid grid-cols-3 gap-6">
                <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900">
                   <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Actores Mapeados</p>
                   <p className="text-3xl font-black">{actors.length}</p>
                </div>
                <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900">
                   <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Eventos Críticos</p>
                   <p className="text-3xl font-black">{incidents.length}</p>
                </div>
                <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900">
                   <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Nivel Tensión</p>
                   <p className="text-3xl font-black text-red-500">{conflictInfo.severidad}%</p>
                </div>
             </div>
             <div className="mt-8">
                <div className="flex justify-between items-end mb-3">
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Progreso de la Matriz</span>
                   <span className="text-xs font-black text-primary">{progress}%</span>
                </div>
                <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                   <div className="h-full bg-primary transition-all duration-1000" style={{width: `${progress}%`}}></div>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* Guía Informativa (Limpia) */}
      <div className="p-8 rounded-[32px] border border-primary/10 bg-primary/5 flex items-center gap-6">
          <div className="size-16 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
             <span className="material-symbols-outlined text-primary text-3xl">info</span>
          </div>
          <div>
             <h4 className="font-black text-sm uppercase mb-1">Nota de Confidencialidad</h4>
             <p className="text-xs text-slate-500 leading-relaxed">Toda la información ingresada en este sistema es privada y será utilizada únicamente por ORASI Consulting Group para el diseño de estrategias de paz social y sostenibilidad.</p>
          </div>
      </div>
    </div>
  );
};

export default Dashboard;
