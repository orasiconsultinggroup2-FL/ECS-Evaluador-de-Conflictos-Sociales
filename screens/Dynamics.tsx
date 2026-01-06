import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useConflict } from '../context/ConflictContext';

const Dynamics: React.FC = () => {
  const navigate = useNavigate();
  const { actors, updateActor } = useConflict();

  const elementQuestions = [
    { key: 'actores', label: 'ACTORES', q: '¿Quiénes tienen la facultad de tomar decisiones? ¿Quiénes tienen la fuerza o el poder de bloquear decisiones?' },
    { key: 'comunicacion', label: 'COMUNICACIÓN', q: '¿Cuáles son los obstáculos existentes para una comunicación efectiva entre las partes?' },
    { key: 'relaciones', label: 'RELACIONES ENTRE LOS ACTORES', q: '¿Qué aspectos de la relación actual hacen difícil o impiden que las partes aborden sus diferencias de manera positiva?' },
    { key: 'posiciones', label: 'POSICIONES (¿Qué piden?)', q: '¿Qué exigen, qué demandan, qué dicen que quieren los actores?' },
    { key: 'intereses', label: 'INTERESES (¿Para qué piden lo que piden?)', q: '¿Cuáles son las preocupaciones, necesidades, temores y aspiraciones que realmente desean satisfacer?' },
    { key: 'alternativas', label: 'ALTERNATIVAS (Si abandona el diálogo)', q: '¿Qué cosas puede hacer cada uno por su lado para satisfacer sus intereses si no se logra un acuerdo?' },
    { key: 'opciones', label: 'OPCIONES (Posibles soluciones creativas)', q: '¿Cuáles son posibles soluciones que podrían satisfacer los diversos intereses de las partes?' },
    { key: 'legitimidad', label: 'LEGITIMIDAD (Criterios Objetivos)', q: '¿Qué criterio objetivo puede ayudar a seleccionar la opción más atractiva?' },
    { key: 'compromisos', label: 'COMPROMISOS', q: '¿Existen compromisos razonables que cada una de las partes podría esperar aceptar e implementar?' },
  ];

  return (
    <div className="flex flex-col gap-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-primary">
            <button onClick={() => navigate('/history')} className="hover:scale-110 transition-transform flex items-center gap-2 group">
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
              <span className="text-[10px] font-black uppercase tracking-widest group-hover:underline">Volver al Paso 6</span>
            </button>
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">7.- Elementos para Análisis del Caso</h1>
          <p className="text-slate-500 font-medium">Análisis cualitativo basado en la metodología de Harvard.</p>
        </div>
        <button 
          onClick={() => navigate('/actors')}
          className="bg-primary text-white font-black py-4 px-10 rounded-2xl flex items-center gap-2 transition-all shadow-xl shadow-primary/20 uppercase text-xs tracking-[0.2em] hover:scale-105"
        >
          Continuar: Paso 8
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </button>
      </div>

      <div className="space-y-12">
        {actors.map(actor => (
          <div key={actor.id} className="bg-white dark:bg-[#1a2632] rounded-[40px] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="bg-[#101922] p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-black text-white text-xl uppercase tracking-tight">Analizando Actor: {actor.name}</h3>
              <div className="px-4 py-1.5 bg-primary/20 rounded-full border border-primary/30">
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Metodología ORASI LAB</span>
              </div>
            </div>
            <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
              {elementQuestions.map(item => (
                <div key={item.key} className="flex flex-col gap-4 group">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest group-focus-within:text-primary transition-colors">{item.label}</label>
                    <p className="text-[11px] text-slate-400 font-medium leading-relaxed italic">{item.q}</p>
                  </div>
                  <textarea 
                    value={(actor.analisis as any)?.[item.key] || ''}
                    onChange={(e) => updateActor(actor.id, { 
                      analisis: { ...(actor.analisis || {}), [item.key]: e.target.value } as any 
                    })}
                    className="rounded-3xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-6 text-sm min-h-[140px] outline-none focus:border-primary focus:bg-white dark:focus:bg-slate-900 transition-all font-medium"
                    placeholder="Ingrese su análisis estratégico aquí..."
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
        {actors.length === 0 && (
          <div className="py-24 text-center bg-white dark:bg-[#1a2632] rounded-[40px] border-4 border-dashed border-slate-100 dark:border-slate-800 flex flex-col items-center gap-6">
            <span className="material-symbols-outlined text-6xl text-slate-300">group_off</span>
            <div className="space-y-2">
              <p className="font-black text-slate-400 uppercase tracking-widest text-lg">No se han registrado actores aún</p>
              <p className="text-slate-400 text-sm">Debe mapear los actores en el paso siguiente o registrarlos para habilitar este análisis.</p>
            </div>
            <button onClick={() => navigate('/actors')} className="mt-4 px-8 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-primary transition-colors">Ir a Mapeo de Actores</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dynamics;