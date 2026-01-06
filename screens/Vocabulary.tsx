
import React, { useState } from 'react';
import { getDefinition } from '../services/geminiService';

const Vocabulary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [result, setResult] = useState<{definition: string, application: string, example: string} | null>(null);
  const [activeTerm, setActiveTerm] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (termOverride?: string, e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const termToSearch = termOverride || searchTerm;
    if (!termToSearch.trim()) return;

    setLoading(true);
    setResult(null); // Limpiar resultado previo para evitar confusión visual
    setActiveTerm(termToSearch);
    
    const data = await getDefinition(termToSearch);
    if (data) {
      setResult(data);
    }
    setLoading(false);
  };

  const suggestedTerms = ["MAPAN", "ZOPA", "Legitimidad", "Intereses vs Posiciones", "Escalada de Conflicto"];

  return (
    <div className="flex flex-col gap-10 animate-in fade-in duration-700 max-w-5xl mx-auto pb-20">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
          <span className="material-symbols-outlined text-primary text-sm">psychology</span>
          <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Consultoría Asistida por IA</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">Vocabulario Inteligente</h1>
        <p className="text-slate-500 max-w-2xl mx-auto font-medium">Consulte terminología técnica y metodológica con precisión garantizada por el modelo Harvard.</p>
      </div>

      {/* Buscador */}
      <form onSubmit={(e) => handleSearch(undefined, e)} className="relative group">
        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
          <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors">search</span>
        </div>
        <input 
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Escriba un término (Ej: ZOPA, MAPAN, Legitimidad...)"
          className="w-full h-20 pl-16 pr-44 bg-white dark:bg-[#1a2632] border-2 border-slate-100 dark:border-slate-800 rounded-[32px] text-lg font-bold shadow-xl focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all"
        />
        <button 
          type="submit"
          disabled={loading}
          className="absolute right-3 top-3 bottom-3 px-8 bg-primary text-white rounded-[24px] font-black text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
        >
          {loading ? 'Consultando...' : 'Consultar IA'}
        </button>
      </form>

      {/* Sugerencias Rápidas */}
      <div className="flex flex-wrap justify-center gap-3">
        {suggestedTerms.map(term => (
          <button 
            key={term}
            onClick={() => { setSearchTerm(term); handleSearch(term); }}
            className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${
              activeTerm === term 
                ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border-transparent hover:border-primary/20 hover:text-primary'
            }`}
          >
            {term}
          </button>
        ))}
      </div>

      {/* Resultados */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="size-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] animate-pulse">Analizando concepto técnico...</p>
        </div>
      ) : result ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in slide-in-from-bottom-6 duration-500">
          <div className="lg:col-span-7 bg-white dark:bg-[#1a2632] p-10 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-2xl space-y-8">
            <div className="space-y-2">
              <span className="text-[10px] font-black text-primary uppercase tracking-widest">Definición Técnica Oficial</span>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white uppercase">{activeTerm}</h2>
            </div>
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-medium italic border-l-4 border-primary/30 pl-6">
              "{result.definition}"
            </p>
            <div className="h-px bg-slate-100 dark:bg-slate-800"></div>
            <div className="space-y-3">
              <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">settings_suggest</span>
                Aplicación Estratégica en Conflictos
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">{result.application}</p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#101922] p-8 rounded-[40px] text-white shadow-2xl border border-white/5 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="size-10 bg-primary/20 rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">lightbulb</span>
                </div>
                <h3 className="text-xs font-black uppercase tracking-widest">Escenario de Ejemplo</h3>
              </div>
              <p className="text-sm text-slate-400 leading-loose italic flex-1">
                {result.example}
              </p>
              <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-2 opacity-40">
                <span className="material-symbols-outlined text-xs">verified</span>
                <span className="text-[9px] font-bold uppercase tracking-widest">Validado por ORASI Lab IA</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 opacity-20 border-2 border-dashed border-slate-300 dark:border-slate-800 rounded-[40px]">
          <span className="material-symbols-outlined text-8xl mb-4">dictionary</span>
          <p className="font-black uppercase tracking-[0.2em] text-sm text-center">Seleccione un término para visualizar<br/>su definición técnica correcta</p>
        </div>
      )}
    </div>
  );
};

export default Vocabulary;
