
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useConflict } from '../context/ConflictContext';

const Repository: React.FC = () => {
  const navigate = useNavigate();
  const { savedCases, loadCase, deleteCase, exportCaseToJSON, importCaseFromJSON, loadDemoData } = useConflict();
  const [searchTerm, setSearchTerm] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLoad = (id: string) => {
    loadCase(id);
    navigate('/');
  };

  const filteredCases = savedCases.filter(c => 
    c.conflictInfo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.conflictInfo.gestorResponsable.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        await importCaseFromJSON(file);
        alert('Caso importado exitosamente.');
      } catch (err) {
        alert('Error al importar. Formato inválido.');
      }
    }
  };

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-4xl">database</span>
            Repositorio Estratégico
          </h1>
          <p className="text-slate-500 font-medium">Historial de evaluaciones y base de datos de casos.</p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <button 
            onClick={() => { if(confirm('Esto restaurará los casos de prueba. ¿Continuar?')) loadDemoData(); }}
            className="flex items-center gap-2 px-5 py-3 bg-primary/10 text-primary rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-primary/20 transition-all border border-primary/10"
          >
            <span className="material-symbols-outlined text-[18px]">clinical_notes</span>
            Cargar Casos Demo
          </button>
          <input type="file" ref={fileInputRef} onChange={handleImport} accept=".json" className="hidden" />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-5 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl font-black text-[10px] uppercase tracking-widest"
          >
            <span className="material-symbols-outlined text-[18px]">upload_file</span>
            Importar
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1a2632] rounded-[32px] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input 
              type="text" 
              placeholder="Buscar por título o gestor..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 h-12 rounded-2xl bg-slate-50 dark:bg-slate-900 border-none outline-none font-medium text-sm focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-800/30 text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800">
                <th className="px-8 py-5">Identificador / Fecha</th>
                <th className="px-6 py-5">Título del Conflicto</th>
                <th className="px-6 py-5 text-center">Estado ORASI</th>
                <th className="px-6 py-5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {filteredCases.map((c) => (
                <tr key={c.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-primary uppercase">{c.id}</span>
                      <span className="text-[10px] text-slate-400 font-bold">{new Date(c.timestamp).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-slate-800 dark:text-slate-200 uppercase leading-tight">{c.conflictInfo.title}</span>
                      <span className="text-[10px] text-slate-500 font-medium">{c.conflictInfo.departamento}, {c.conflictInfo.provincia}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                      c.conflictInfo.viabilityStatus === 'Caso Aceptado' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      c.conflictInfo.viabilityStatus === 'Caso No Viable' ? 'bg-red-50 text-red-600 border-red-100' :
                      'bg-slate-50 text-slate-400 border-slate-100'
                    }`}>
                      {c.conflictInfo.viabilityStatus}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleLoad(c.id)}
                        className="p-2.5 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
                        title="Abrir Caso"
                      >
                        <span className="material-symbols-outlined text-[20px]">file_open</span>
                      </button>
                      <button 
                        onClick={() => exportCaseToJSON(c.id)}
                        className="p-2.5 rounded-xl bg-orange-50 text-orange-600 hover:bg-orange-500 hover:text-white transition-all shadow-sm"
                        title="Exportar"
                      >
                        <span className="material-symbols-outlined text-[20px]">ios_share</span>
                      </button>
                      <button 
                        onClick={() => { if(confirm('¿Eliminar evaluación?')) deleteCase(c.id); }}
                        className="p-2.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                        title="Borrar"
                      >
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredCases.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-8 py-20 text-center opacity-30">
                    <p className="font-black uppercase tracking-widest text-sm">Sin registros para mostrar</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Repository;
