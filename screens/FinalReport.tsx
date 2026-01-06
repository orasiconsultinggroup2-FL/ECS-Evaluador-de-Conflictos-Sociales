import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useConflict } from '../context/ConflictContext';
import { generateStrategyAnalysis } from '../services/geminiService';

const FinalReport: React.FC = () => {
  const { conflictInfo, actors, incidents, user, saveCurrentCase } = useConflict();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<string>('');

  const generateAIReport = async () => {
    setLoading(true);
    const dataString = JSON.stringify({ conflictInfo, actors, incidents });
    const result = await generateStrategyAnalysis(`Genera una sección de "RECOMENDACIONES DE SEGUIMIENTO" profesional para este caso de conflicto. Datos: ${dataString}`);
    setRecommendations(result?.longTermOutlook || 'No se pudo generar el reporte.');
    setLoading(false);
  };

  const handleSave = () => {
    saveCurrentCase();
    alert('Caso guardado exitosamente en el repositorio local.');
  };

  return (
    <div className="flex flex-col gap-8 pb-20 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center bg-white dark:bg-[#1a2632] p-8 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 gap-6">
        <div className="flex items-center gap-6">
          <button onClick={() => navigate('/risk')} className="size-14 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm">
            <span className="material-symbols-outlined text-3xl">arrow_back</span>
          </button>
          <div>
            <h1 className="text-3xl font-black tracking-tight">Informe Final: Ficha Matriz</h1>
            <p className="text-sm text-slate-500 font-medium italic">Documento estratégico consolidado listo para impresión.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={handleSave}
            className="bg-emerald-50 text-emerald-700 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-3 border border-emerald-100 hover:bg-emerald-100 transition-all"
          >
            <span className="material-symbols-outlined text-lg">save</span> Guardar Repo
          </button>
          <button onClick={() => window.print()} className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-3 border border-slate-900 hover:bg-black transition-all shadow-xl">
            <span className="material-symbols-outlined text-lg">print</span> Imprimir Matriz
          </button>
          <button 
            onClick={generateAIReport}
            className="bg-primary text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-3 shadow-2xl shadow-primary/30 transition-all hover:scale-105"
            disabled={loading}
          >
            <span className="material-symbols-outlined text-lg">{loading ? 'sync' : 'magic_button'}</span>
            {loading ? 'Sintetizando...' : 'Análisis Estratégico IA'}
          </button>
        </div>
      </div>

      {/* Print Area */}
      <div id="print-area" className="bg-white text-black p-16 shadow-2xl rounded-sm border border-slate-300 print:shadow-none print:border-none max-w-[210mm] mx-auto min-h-[297mm] font-sans">
        
        {/* PDF Header Section */}
        <div className="flex justify-between items-start mb-12 border-b-2 border-slate-900 pb-8">
           <div className="flex items-center gap-4">
              <div className="size-16 bg-slate-900 flex items-center justify-center rounded-xl">
                 <span className="material-symbols-outlined text-white text-4xl">analytics</span>
              </div>
              <div>
                 <h2 className="text-3xl font-black tracking-tighter leading-none">ORASI</h2>
                 <p className="text-[10px] font-bold text-slate-500 mt-1 uppercase tracking-[0.2em]">Consulting Group</p>
              </div>
           </div>
           <div className="text-right text-[9px] font-bold text-slate-500 uppercase tracking-widest space-y-1">
              <p className="text-slate-900">... Logra Mejores Resultados!</p>
              <p>... Mejores Procesos, Mejores Relaciones!</p>
           </div>
        </div>

        <div className="bg-slate-500 text-white p-4 text-center font-black text-xl uppercase mb-8 tracking-[0.2em] border-2 border-black">
          FICHA MATRIZ DE EVALUACIÓN DE CONFLICTO
        </div>

        {/* Section 1 & 2 & 3 & 4 & 5 */}
        <div className="grid grid-cols-12 border-t-2 border-l-2 border-black text-[10px]">
          <div className="col-span-3 border-r-2 border-b-2 border-black p-3 font-bold bg-slate-100 uppercase">1.- NOMBRE DEL CONFLICTO</div>
          <div className="col-span-9 border-r-2 border-b-2 border-black p-3 font-black text-sm uppercase">{conflictInfo.title || 'SIN NOMBRE'}</div>

          <div className="col-span-12 border-r-2 border-b-2 border-black p-3 font-bold bg-slate-200 uppercase tracking-widest text-center">2.- ÁMBITO GEOGRÁFICO</div>
          <div className="col-span-3 border-r-2 border-b-2 border-black p-3 italic">Departamento / Provincia:</div>
          <div className="col-span-3 border-r-2 border-b-2 border-black p-3 font-bold">{conflictInfo.departamento} / {conflictInfo.provincia}</div>
          <div className="col-span-3 border-r-2 border-b-2 border-black p-3 italic">Distrito / Localidad:</div>
          <div className="col-span-3 border-r-2 border-b-2 border-black p-3 font-bold">{conflictInfo.distrito} / {conflictInfo.localidad}</div>

          <div className="col-span-3 border-r-2 border-b-2 border-black p-3 font-bold bg-slate-100 uppercase">3.- FECHA / {user?.role || 'GESTOR'}</div>
          <div className="col-span-9 border-r-2 border-b-2 border-black p-3 font-bold uppercase">{new Date().toLocaleDateString()} / {conflictInfo.gestorResponsable}</div>

          <div className="col-span-3 border-r-2 border-b-2 border-black p-3 font-bold bg-slate-100 uppercase">4.- EXPLICA LA PROBLEMÁTICA</div>
          <div className="col-span-9 border-r-2 border-b-2 border-black p-3 italic leading-relaxed">{conflictInfo.problematica || 'No se ha detallado la problemática.'}</div>

          <div className="col-span-3 border-r-2 border-b-2 border-black p-3 font-bold bg-slate-100 uppercase">5.- NATURALEZA DE LA DISPUTA</div>
          <div className="col-span-9 border-r-2 border-b-2 border-black p-3 italic">{conflictInfo.naturalezaDisputa || '-'}</div>
        </div>

        {/* Section 6 */}
        <div className="mt-8 border-2 border-black">
          <div className="bg-slate-200 p-3 font-bold text-[11px] uppercase border-b-2 border-black">
            6.- CONTEXTO Y ANTECEDENTES (Antecedentes - ¿cómo se ha tratado de abordar el problema?)
          </div>
          <div className="p-4 space-y-6 text-[10px]">
            <div>
              <p className="font-bold underline mb-2 uppercase">6.1.- Actos de Violencia:</p>
              <div className="pl-4 italic">
                {incidents.filter(i => i.type === 'Violencia').length > 0 ? (
                  incidents.filter(i => i.type === 'Violencia').map(i => <p key={i.id} className="mb-2">• {i.date} - {i.title}: {i.description}</p>)
                ) : <p>No se registran actos de violencia significativos.</p>}
              </div>
            </div>
            <div>
              <p className="font-bold underline mb-2 uppercase">6.2.- Actos de Negociación:</p>
              <div className="pl-4 italic">
                {incidents.filter(i => i.type === 'Negociación').length > 0 ? (
                  incidents.filter(i => i.type === 'Negociación').map(i => <p key={i.id} className="mb-2">• {i.date} - {i.title}: {i.description}</p>)
                ) : <p>No se registran intentos de negociación documentados.</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Section 8: Elements (as requested) */}
        <div className="mt-8">
           <div className="bg-slate-400 text-white p-3 font-bold text-[11px] uppercase border-2 border-black">
              7.- ELEMENTOS PARA ANÁLISIS DEL CASO (RESUMEN)
           </div>
           <div className="overflow-x-auto">
              <table className="w-full border-collapse border-x-2 border-b-2 border-black text-[9px]">
                 <thead>
                    <tr className="bg-slate-100">
                       <th className="border-2 border-black p-2 w-1/4">Elementos</th>
                       {actors.slice(0, 3).map(a => (
                         <th key={a.id} className="border-2 border-black p-2 font-black uppercase">{a.name}</th>
                       ))}
                    </tr>
                 </thead>
                 <tbody>
                    {['actores', 'comunicacion', 'relaciones', 'posiciones', 'intereses', 'alternativas', 'opciones', 'legitimidad', 'compromisos'].map(key => (
                       <tr key={key}>
                          <td className="border-2 border-black p-2 font-bold bg-slate-50 uppercase">{key}</td>
                          {actors.slice(0, 3).map(a => (
                             <td key={a.id} className="border-2 border-black p-2 italic leading-tight">
                                {(a.analisis as any)?.[key] || '-'}
                             </td>
                          ))}
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>

        {/* Section 12: Recommendations */}
        <div className="mt-8 border-2 border-black p-8 bg-slate-50">
           <h3 className="text-center font-black text-[12px] border-b-2 border-black pb-4 mb-6 uppercase tracking-[0.3em]">
              RECOMENDACIONES ESTRATÉGICAS AL: {new Date().toLocaleDateString()}
           </h3>
           <div className="text-[10px] leading-loose italic whitespace-pre-wrap">
              {recommendations || "Seleccione 'Análisis Estratégico IA' en la parte superior para generar la síntesis automática basada en los datos recolectados."}
           </div>
        </div>

        {/* Footer Info */}
        <div className="mt-auto pt-16 flex justify-between items-end text-[8px] font-bold text-slate-400 uppercase tracking-widest">
           <div className="flex flex-col gap-1">
              <p>Website: linktr.ee/LuisOrelbarra</p>
              <p>WhatsApp: +51 986.375.900</p>
           </div>
           <div className="flex flex-col items-center">
              <div className="w-48 h-px bg-black mb-2"></div>
              <p className="text-black font-black">Firma del Gestor Responsable</p>
              <p>{conflictInfo.gestorResponsable}</p>
           </div>
        </div>

      </div>
    </div>
  );
};

export default FinalReport;