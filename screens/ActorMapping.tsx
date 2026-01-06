import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useConflict } from '../context/ConflictContext';
import { ActorStance } from '../types';

const ActorMapping: React.FC = () => {
  const navigate = useNavigate();
  const { actors, addActor, updateActor } = useConflict();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Gobierno',
    stance: ActorStance.NEUTRAL,
    influence: 50
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addActor(formData);
    setShowModal(false);
    setFormData({ name: '', type: 'Gobierno', stance: ActorStance.NEUTRAL, influence: 50 });
  };

  return (
    <div className="flex flex-col gap-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-primary mb-4">
            <button onClick={() => navigate('/dynamics')} className="hover:scale-110 transition-transform flex items-center gap-2 group">
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
              <span className="text-[10px] font-black uppercase tracking-widest group-hover:underline">Volver al Paso 7</span>
            </button>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-3">8.- Mapeo de Actores y Declaraciones</h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-medium italic">Principales Declaraciones que Reflejan sus Posiciones.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setShowModal(true)}
            className="bg-white dark:bg-slate-800 text-primary border-2 border-primary/20 font-black py-3.5 px-8 rounded-2xl flex items-center gap-3 hover:bg-primary hover:text-white transition-all shadow-xl shadow-primary/5 uppercase text-[10px] tracking-widest"
          >
            <span className="material-symbols-outlined text-[20px]">person_add</span> Nuevo Actor
          </button>
          <button 
            onClick={() => navigate('/risk')}
            className="bg-primary text-white font-black py-3.5 px-10 rounded-2xl flex items-center gap-3 transition-all shadow-xl shadow-primary/20 uppercase text-[10px] tracking-[0.2em] hover:scale-105"
          >
            Continuar: Paso 11
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1a2632] rounded-[40px] shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-[11px] font-black text-slate-500 uppercase tracking-[0.2em]">
                <th className="py-8 pl-10 pr-4">Nombre del Actor</th>
                <th className="py-8 px-6">Posiciones (Lo que exigen y demandan)</th>
                <th className="py-8 px-6">Interés (Lo que realmente buscan)</th>
                <th className="py-8 px-6">Poder / Influencia</th>
                <th className="py-8 px-10 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {actors.map(actor => (
                <tr key={actor.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                  <td className="py-8 pl-10 pr-4">
                    <div className="flex flex-col gap-1">
                      <p className="text-slate-900 dark:text-white font-black text-sm uppercase tracking-tight">{actor.name}</p>
                      <div className="flex items-center gap-2">
                         <span className="size-2 rounded-full bg-primary/40"></span>
                         <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{actor.type}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-8 px-6 max-w-xs">
                    <textarea 
                      value={actor.posiciones || ''} 
                      onChange={(e) => updateActor(actor.id, { posiciones: e.target.value })}
                      className="w-full bg-transparent border-none p-0 text-sm italic text-slate-600 dark:text-slate-400 focus:ring-0 resize-none min-h-[60px] leading-relaxed"
                      placeholder="Describa la posición oficial..."
                    />
                  </td>
                  <td className="py-8 px-6 max-w-xs">
                    <textarea 
                      value={actor.intereses || ''} 
                      onChange={(e) => updateActor(actor.id, { intereses: e.target.value })}
                      className="w-full bg-transparent border-none p-0 text-sm text-slate-700 dark:text-slate-300 focus:ring-0 resize-none min-h-[60px] font-bold leading-relaxed"
                      placeholder="Describa el interés subyacente..."
                    />
                  </td>
                  <td className="py-8 px-6">
                    <div className="flex flex-col gap-2 min-w-[120px]">
                      <div className="flex justify-between items-center text-[9px] font-black text-slate-400 uppercase tracking-widest">
                        <span>Influencia</span>
                        <span>{actor.influence}%</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-primary h-full rounded-full transition-all duration-500" 
                          style={{ width: `${actor.influence}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-8 px-10 text-right">
                    <button className="p-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-500/10 text-slate-300 hover:text-red-500 transition-all">
                      <span className="material-symbols-outlined text-[20px]">delete</span>
                    </button>
                  </td>
                </tr>
              ))}
              {actors.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-32 text-center text-slate-300">
                    <span className="material-symbols-outlined text-6xl mb-4 opacity-20">group_add</span>
                    <p className="font-black uppercase tracking-[0.3em] text-sm opacity-50">Empiece registrando los actores clave del conflicto</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-in fade-in duration-300">
          <div className="bg-white dark:bg-[#1a2632] rounded-[48px] w-full max-w-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
            <div className="p-10 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-black uppercase tracking-tight text-slate-900 dark:text-white">Nuevo Actor</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1">Defina el perfil estratégico</p>
              </div>
              <button onClick={() => setShowModal(false)} className="size-12 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400 transition-all">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-10 space-y-8">
              <label className="flex flex-col gap-3">
                <span className="text-[11px] font-black uppercase text-slate-400 tracking-widest ml-1">Nombre de la Organización / Líder</span>
                <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 h-16 px-6 outline-none font-bold text-slate-800 dark:text-white focus:border-primary transition-all" placeholder="Ej: Comité de Regantes..." required />
              </label>
              <div className="grid grid-cols-2 gap-6">
                <label className="flex flex-col gap-3">
                  <span className="text-[11px] font-black uppercase text-slate-400 tracking-widest ml-1">Categoría</span>
                  <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 h-16 px-6 outline-none font-bold text-slate-800 dark:text-white focus:border-primary transition-all appearance-none cursor-pointer">
                    <option value="Gobierno">Gobierno</option>
                    <option value="Comunidad">Comunidad</option>
                    <option value="ONG">ONG</option>
                    <option value="Económico">Económico</option>
                    <option value="Mediador Externo">Mediador Externo</option>
                  </select>
                </label>
                <label className="flex flex-col gap-3">
                  <span className="text-[11px] font-black uppercase text-slate-400 tracking-widest ml-1">Postura</span>
                  <select value={formData.stance} onChange={e => setFormData({...formData, stance: e.target.value as any})} className="rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 h-16 px-6 outline-none font-bold text-slate-800 dark:text-white focus:border-primary transition-all appearance-none cursor-pointer">
                    {Object.values(ActorStance).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </label>
              </div>
              <label className="flex flex-col gap-4">
                <div className="flex justify-between items-end">
                  <span className="text-[11px] font-black uppercase text-slate-400 tracking-widest ml-1">Capacidad de Influencia</span>
                  <span className="text-xl font-black text-primary">{formData.influence}%</span>
                </div>
                <input type="range" value={formData.influence} onChange={e => setFormData({...formData, influence: parseInt(e.target.value)})} min="0" max="100" className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary" />
              </label>
              <div className="flex justify-end gap-4 pt-6">
                <button type="button" onClick={() => setShowModal(false)} className="px-8 py-4 text-slate-400 font-black uppercase text-[10px] tracking-widest hover:text-slate-900 transition-colors">Descartar</button>
                <button type="submit" className="px-12 py-5 bg-primary text-white font-black rounded-3xl uppercase text-[11px] tracking-[0.2em] shadow-2xl shadow-primary/30 hover:scale-[1.03] active:scale-95 transition-all">Registrar Actor</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActorMapping;