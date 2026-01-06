
import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useConflict } from '../context/ConflictContext';
import { AttachedFile } from '../types';

const Identification: React.FC = () => {
  const navigate = useNavigate();
  const { conflictInfo, setConflictInfo, user } = useConflict();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'number') {
      const num = parseInt(value);
      setConflictInfo({ [name]: isNaN(num) ? 0 : num });
    } else {
      setConflictInfo({ [name]: value });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newFiles: AttachedFile[] = Array.from(files).map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.type,
      size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
      url: URL.createObjectURL(file)
    }));

    setConflictInfo({ files: [...(conflictInfo.files || []), ...newFiles] });
  };

  const removeFile = (id: string) => {
    setConflictInfo({ files: conflictInfo.files?.filter(f => f.id !== id) });
  };

  const getFileIcon = (type: string) => {
    if (type.includes('pdf')) return 'picture_as_pdf';
    if (type.includes('image')) return 'image';
    if (type.includes('word') || type.includes('officedocument')) return 'description';
    return 'attach_file';
  };

  return (
    <div className="flex flex-col gap-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-primary">
            <button onClick={() => navigate('/')} className="hover:scale-110 transition-transform flex items-center gap-2 group">
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
              <span className="text-[10px] font-black uppercase tracking-widest group-hover:underline">Volver al Dashboard</span>
            </button>
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Identificación de Matriz</h1>
          <p className="text-slate-500 font-medium text-sm">Fase 1: Datos generales y georeferencia del conflicto.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-[#1a2632] p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="pb-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
             <span className="material-symbols-outlined text-primary text-xl">info</span>
             <h3 className="text-sm font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest">1.- Información Base</h3>
          </div>
          
          <label className="flex flex-col gap-2">
            <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider ml-1">Nombre del Conflicto</span>
            <input name="title" value={conflictInfo.title} onChange={handleInputChange} placeholder="Ej: Disputa por recursos hídricos en cuenca..." className="rounded-2xl border-slate-200 bg-slate-50 dark:bg-slate-900 dark:border-slate-800 h-14 px-5 focus:ring-4 focus:ring-primary/10 transition-all outline-none font-medium" />
          </label>

          <div className="pb-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 mt-4">
             <span className="material-symbols-outlined text-primary text-xl">location_on</span>
             <h3 className="text-sm font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest">2.- Ámbito Geográfico</h3>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <label className="flex flex-col gap-2">
              <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider ml-1">Departamento</span>
              <input name="departamento" value={conflictInfo.departamento} onChange={handleInputChange} className="rounded-2xl border-slate-200 bg-slate-50 dark:bg-slate-900 dark:border-slate-800 h-14 px-5 outline-none" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider ml-1">Provincia</span>
              <input name="provincia" value={conflictInfo.provincia} onChange={handleInputChange} className="rounded-2xl border-slate-200 bg-slate-50 dark:bg-slate-900 dark:border-slate-800 h-14 px-5 outline-none" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider ml-1">Distrito</span>
              <input name="distrito" value={conflictInfo.distrito} onChange={handleInputChange} className="rounded-2xl border-slate-200 bg-slate-50 dark:bg-slate-900 dark:border-slate-800 h-14 px-5 outline-none" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider ml-1">Localidad</span>
              <input name="localidad" value={conflictInfo.localidad} onChange={handleInputChange} className="rounded-2xl border-slate-200 bg-slate-50 dark:bg-slate-900 dark:border-slate-800 h-14 px-5 outline-none" />
            </label>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1a2632] p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="pb-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
             <span className="material-symbols-outlined text-primary text-xl">admin_panel_settings</span>
             <h3 className="text-sm font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest">Responsabilidades</h3>
          </div>
          <label className="flex flex-col gap-2">
            <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider ml-1">{user?.role || 'Cargo o Función'}</span>
            <input name="gestorResponsable" value={conflictInfo.gestorResponsable} onChange={handleInputChange} className="rounded-2xl border-slate-200 bg-slate-50 dark:bg-slate-900 dark:border-slate-800 h-14 px-5 outline-none font-bold" />
          </label>
          
          <label className="flex flex-col gap-2">
            <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider ml-1">Explica la problemática</span>
            <textarea name="problematica" value={conflictInfo.problematica} onChange={handleInputChange} className="rounded-2xl border-slate-200 bg-slate-50 dark:bg-slate-900 dark:border-slate-800 p-5 min-h-[100px] outline-none resize-none font-medium" placeholder="Describe el núcleo central del conflicto..." />
          </label>

          {/* Módulo de Carga de Archivos */}
          <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider">Documentación Adjunta (Evidencia)</span>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-sm">add</span> Subir Archivo
              </button>
            </div>
            
            <input 
              type="file" 
              multiple 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.xlsx"
            />

            <div className="flex flex-wrap gap-2">
              {conflictInfo.files?.map(file => (
                <div key={file.id} className="flex items-center gap-2 bg-white dark:bg-slate-800 p-2 pl-3 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm animate-in fade-in zoom-in-95">
                  <span className="material-symbols-outlined text-primary text-lg">{getFileIcon(file.type)}</span>
                  <div className="flex flex-col max-w-[120px]">
                    <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 truncate" title={file.name}>{file.name}</span>
                    <span className="text-[8px] text-slate-400 uppercase">{file.size}</span>
                  </div>
                  <button onClick={() => removeFile(file.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                    <span className="material-symbols-outlined text-sm">close</span>
                  </button>
                </div>
              ))}
              {(!conflictInfo.files || conflictInfo.files.length === 0) && (
                <p className="text-[10px] text-slate-400 italic py-2">No hay archivos cargados (PDF, Word, Fotos...)</p>
              )}
            </div>
          </div>

          <label className="flex flex-col gap-2">
            <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider ml-1">Naturaleza de la Disputa</span>
            <textarea name="naturalezaDisputa" value={conflictInfo.naturalezaDisputa} onChange={handleInputChange} className="rounded-2xl border-slate-200 bg-slate-50 dark:bg-slate-900 dark:border-slate-800 p-5 min-h-[100px] outline-none resize-none font-medium" placeholder="Demandas principales, reclamos legales o sociales..." />
          </label>

          <div className="grid grid-cols-2 gap-5">
            <label className="flex flex-col gap-2">
              <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider ml-1">Población Afectada</span>
              <input type="number" name="poblacion" value={conflictInfo.poblacion} onChange={handleInputChange} className="rounded-2xl border-slate-200 bg-slate-50 dark:bg-slate-900 dark:border-slate-800 h-14 px-5 outline-none font-bold text-primary" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider ml-1">Severidad (0-100)</span>
              <input type="number" name="severidad" min="0" max="100" value={conflictInfo.severidad} onChange={handleInputChange} className="rounded-2xl border-slate-200 bg-slate-50 dark:bg-slate-900 dark:border-slate-800 h-14 px-5 outline-none font-bold text-red-500" />
            </label>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-6">
        <button 
          onClick={() => navigate('/history')} 
          className="px-12 py-5 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/25 hover:scale-[1.03] active:scale-95 transition-all uppercase tracking-[0.2em] text-[12px] flex items-center gap-3"
        >
          Siguiente: Paso 6
          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default Identification;
