
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateStrategyAnalysis, generateConflictVisual } from '../services/geminiService';
import { useConflict } from '../context/ConflictContext';
import { RiskLevel, ViabilityStatus } from '../types';

const RiskAssessment: React.FC = () => {
  const navigate = useNavigate();
  const { conflictInfo, actors, setConflictInfo, saveCurrentCase } = useConflict();
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);
  const [conflictImage, setConflictImage] = useState<string | null>(null);

  const handleGenerateAnalysis = async () => {
    setLoading(true);
    const details = `
      Título: ${conflictInfo.title}
      Problemática: ${conflictInfo.problematica}
      Naturaleza: ${conflictInfo.naturalezaDisputa}
      Severidad: ${conflictInfo.severidad}%
      Actores: ${actors.map(a => `${a.name} (${a.stance})`).join(', ')}
    `;
    const result = await generateStrategyAnalysis(details);
    setAiAnalysis(result);
    setLoading(false);
  };

  const handleGenerateImage = async () => {
    setImageLoading(true);
    const prompt = `Conflict title: ${conflictInfo.title}. Problem: ${conflictInfo.problematica}. Tension and strategic resolution.`;
    const imageUrl = await generateConflictVisual(prompt);
    setConflictImage(imageUrl);
    setImageLoading(false);
  };

  const getRiskLabel = (severity: number) => {
    if (severity > 75) return 'RIESGO CRÍTICO';
    if (severity > 50) return 'RIESGO ALTO';
    if (severity > 25) return 'RIESGO MEDIO';
    return 'RIESGO BAJO';
  };

  const handleDecision = (status: ViabilityStatus) => {
    setConflictInfo({ viabilityStatus: status });
    saveCurrentCase();
  };

  return (
    <div className="flex flex-col gap-10 pb-20 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">11.- Evaluación de Riesgos y Viabilidad</h1>
          <p className="text-slate-500 dark:text-slate-400">Análisis final para determinar la factibilidad de la intervención estratégica.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleGenerateAnalysis} disabled={loading} className="bg-primary/10 text-primary border border-primary/20 font-bold py-2.5 px-6 rounded-2xl flex items-center gap-2 transition-all hover:bg-primary hover:text-white disabled:opacity-50 shadow-sm">
            <span className="material-symbols-outlined">{loading ? 'sync' : 'psychology'}</span>
            Análisis IA
          </button>
          <button onClick={() => navigate('/final-report')} className="bg-primary text-white font-black py-2.5 px-8 rounded-2xl flex items-center gap-2 transition-all shadow-xl shadow-primary/20 uppercase text-[10px] tracking-widest">
            Generar Matriz Final
            <span className="material-symbols-outlined text-sm">description</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 flex flex-col gap-6">
          <section className="bg-white dark:bg-[#1a2632] p-6 rounded-[32px] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-sm font-black mb-6 text-slate-400 uppercase tracking-widest">Nivel de Alerta</h2>
            <div className={`text-center p-6 rounded-2xl ${
              conflictInfo.severidad > 70 ? 'bg-red-50 text-red-600' : 
              conflictInfo.severidad > 40 ? 'bg-orange-50 text-orange-600' : 'bg-emerald-50 text-emerald-600'
            }`}>
              <p className="text-3xl font-black uppercase tracking-tighter">{getRiskLabel(conflictInfo.severidad)}</p>
              <p className="text-xs font-bold mt-1">Impacto Calculado: {conflictInfo.severidad}%</p>
            </div>
          </section>

          <section className="bg-slate-900 text-white p-8 rounded-[40px] shadow-2xl border border-white/10">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-6">Decisión Estratégica</h3>
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => handleDecision(ViabilityStatus.ACCEPTED)}
                className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest border-2 transition-all ${
                  conflictInfo.viabilityStatus === ViabilityStatus.ACCEPTED 
                  ? 'bg-emerald-500 border-emerald-400 text-white' 
                  : 'border-white/10 hover:border-emerald-500 text-slate-400'
                }`}
              >
                Aceptar Caso
              </button>
              <button 
                onClick={() => handleDecision(ViabilityStatus.REJECTED)}
                className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest border-2 transition-all ${
                  conflictInfo.viabilityStatus === ViabilityStatus.REJECTED 
                  ? 'bg-red-500 border-red-400 text-white' 
                  : 'border-white/10 hover:border-red-500 text-slate-400'
                }`}
              >
                Rechazar Caso
              </button>
            </div>
            <textarea 
              value={conflictInfo.viabilityReason}
              onChange={(e) => setConflictInfo({ viabilityReason: e.target.value })}
              placeholder="Escriba aquí la justificación de la decisión..."
              className="mt-6 w-full bg-black/30 border border-white/10 rounded-xl p-4 text-xs font-medium text-slate-300 min-h-[100px] outline-none focus:border-primary transition-all"
            />
          </section>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-6">
          <section className="bg-white dark:bg-[#1a2632] p-8 rounded-[40px] border border-slate-200 dark:border-slate-800 shadow-sm min-h-[500px]">
             <div className="flex justify-between items-center mb-10">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">analytics</span> 
                  Soporte de Decisión IA
                </h2>
                {imageLoading ? (
                  <span className="text-[10px] font-black text-primary animate-pulse uppercase">Dibujando Escenario...</span>
                ) : (
                  <button onClick={handleGenerateImage} className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">Metáfora Visual</button>
                )}
             </div>

            {aiAnalysis ? (
              <div className="space-y-8 animate-in fade-in duration-700">
                <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300 italic leading-relaxed">
                    "{aiAnalysis.riskClassification}"
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {aiAnalysis.suggestedActions.map((action: any, idx: number) => (
                    <div key={idx} className="p-5 border border-slate-100 dark:border-slate-800 rounded-2xl bg-white dark:bg-[#101922]">
                      <h4 className="font-bold text-slate-900 dark:text-white text-[10px] uppercase mb-2 tracking-widest">{action.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{action.description}</p>
                    </div>
                  ))}
                </div>

                {conflictImage && (
                  <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl">
                    <img src={conflictImage} className="w-full h-auto" alt="Conceptual" />
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-[350px] opacity-20">
                <span className="material-symbols-outlined text-6xl">model_training</span>
                <p className="font-black text-sm uppercase mt-4">Esperando Análisis para Decisión</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default RiskAssessment;
