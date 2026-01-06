
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useConflict } from '../context/ConflictContext';

const ClientAccess: React.FC = () => {
  const navigate = useNavigate();
  const { conflictInfo } = useConflict();
  const [copied, setCopied] = useState(false);

  const clientUrl = `https://orasi-lab.evaluador.ai/view/${conflictInfo.id}`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    const content = `ORASI LAB - CREDENCIALES DE ACCESO\n\nCaso: ${conflictInfo.title}\nID: ${conflictInfo.id}\nEnlace: ${clientUrl}\nGenerado el: ${new Date().toLocaleString()}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Acceso_${conflictInfo.id}.txt`;
    a.click();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] animate-in zoom-in-95 duration-500">
      <div className="w-full max-w-4xl bg-white dark:bg-[#1a2632] rounded-[48px] shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800">
        
        {/* Header de la Tarjeta */}
        <div className="bg-[#101922] p-8 md:p-10 flex justify-between items-center">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">Generar Acceso de Cliente</h1>
            <p className="text-[10px] md:text-[11px] font-black text-primary uppercase tracking-[0.3em] mt-2 opacity-80">
              Entorno de revisión certificado para tablets y laptops
            </p>
          </div>
          <button 
            onClick={() => navigate('/final-report')}
            className="size-12 rounded-2xl bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-8 md:p-12 flex flex-col lg:flex-row gap-10">
          
          {/* Columna Izquierda: Link e Info */}
          <div className="flex-1 space-y-8">
            <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 italic">
                Enlace de revisión (Funcional ahora)
              </label>
              <div className="flex items-center gap-2 p-1.5 bg-slate-50 dark:bg-slate-900 rounded-[24px] border border-slate-100 dark:border-slate-800">
                <input 
                  readOnly 
                  value={clientUrl} 
                  className="flex-1 bg-transparent border-none outline-none px-5 text-xs font-bold text-slate-500 truncate"
                />
                <button 
                  onClick={() => handleCopy(clientUrl)}
                  className="size-12 rounded-[20px] bg-[#101922] text-white flex items-center justify-center hover:scale-95 active:scale-90 transition-all"
                >
                  <span className="material-symbols-outlined text-[20px]">content_copy</span>
                </button>
              </div>
            </div>

            <div className="bg-primary/5 border border-primary/10 rounded-[32px] p-8 flex items-start gap-6">
              <div className="size-14 rounded-2xl bg-primary flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined text-white text-3xl">open_in_new</span>
              </div>
              <p className="text-[11px] font-black text-primary uppercase leading-relaxed tracking-wider">
                Este link funciona en cualquier dispositivo con internet. No requiere instalar nada.
              </p>
            </div>
          </div>

          {/* Columna Derecha: QR y TXT */}
          <div className="w-full lg:w-80 flex flex-col gap-4">
            <div className="bg-[#101922] rounded-[40px] p-8 flex flex-col items-center text-center">
              <div className="bg-white p-4 rounded-3xl mb-6 shadow-2xl">
                {/* Simulador de QR */}
                <div className="size-32 bg-slate-100 flex flex-col items-center justify-center gap-1">
                   <div className="grid grid-cols-2 gap-1">
                      <div className="size-6 bg-black"></div>
                      <div className="size-6 bg-black"></div>
                      <div className="size-6 bg-black"></div>
                      <div className="size-6 border-4 border-black"></div>
                   </div>
                   <span className="text-[8px] font-black uppercase text-black">QR-ORASI</span>
                </div>
              </div>
              <p className="text-[10px] font-black text-white uppercase tracking-[0.2em] mb-6">Escanee para ver en mobile</p>
              
              <button 
                onClick={handleDownloadTxt}
                className="w-full py-4 px-6 rounded-2xl border border-white/20 text-white font-black text-[9px] uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white/10 transition-all"
              >
                <span className="material-symbols-outlined text-sm">download</span>
                Guardar en Descargas (.txt)
              </button>
            </div>
          </div>
        </div>

        {/* Footer de la Tarjeta */}
        <div className="px-12 pb-12 flex flex-col md:flex-row gap-4">
          <button 
            onClick={() => handleCopy(`Hola, te comparto el acceso al evaluador de ORASI Lab para el caso: ${conflictInfo.title}. Link: ${clientUrl}`)}
            className="flex-1 h-16 rounded-[24px] bg-[#101922] text-white font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-4 hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
          >
            <span className="material-symbols-outlined">chat</span>
            Copiar para WhatsApp / Mail
          </button>
          
          <button 
            onClick={() => window.open(clientUrl, '_blank')}
            className="md:w-72 h-16 rounded-[24px] border-2 border-slate-100 dark:border-slate-800 text-slate-400 font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
          >
            <span className="material-symbols-outlined">visibility</span>
            Probar Vista Cliente (Local)
          </button>
        </div>

        {copied && (
          <div className="absolute top-10 left-1/2 -translate-x-1/2 px-8 py-3 bg-emerald-500 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-2xl animate-in slide-in-from-top-4">
            ¡Enlace copiado al portapapeles!
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientAccess;
