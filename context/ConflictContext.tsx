
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Actor, Incident, Conflict, RiskLevel, ViabilityStatus, User, AttachedFile } from '../types';

interface ConflictExtended extends Conflict {
  resumen: string;
  poblacion: number;
  severidad: number;
}

interface SavedCase {
  id: string;
  timestamp: string;
  conflictInfo: ConflictExtended;
  actors: Actor[];
  incidents: Incident[];
}

interface ConflictContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;
  conflictInfo: ConflictExtended;
  actors: Actor[];
  incidents: Incident[];
  savedCases: SavedCase[];
  setConflictInfo: (info: Partial<ConflictExtended>) => void;
  updateActor: (id: string, data: Partial<Actor>) => void;
  addActor: (actor: Omit<Actor, 'id'>) => void;
  addIncident: (incident: Omit<Incident, 'id'>) => void;
  saveCurrentCase: () => void;
  loadCase: (id: string) => void;
  deleteCase: (id: string) => void;
  resetAll: () => void;
  exportCaseToJSON: (id: string) => void;
  importCaseFromJSON: (file: File) => Promise<void>;
  calculateProgress: () => number;
  loadDemoData: () => void;
}

const ConflictContext = createContext<ConflictContextType | undefined>(undefined);
const STORAGE_KEY = 'ORASI_CONFLIC_REPO_V4';

export const ConflictProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [conflictInfo, setConflictInfoState] = useState<ConflictExtended>({
    id: 'MATRIZ-' + Math.floor(Math.random() * 10000),
    title: '', departamento: '', provincia: '', distrito: '', localidad: '',
    gestorResponsable: '', problematica: '', naturalezaDisputa: '',
    resumen: '', situacionActual: '', poblacion: 0, severidad: 0,
    riskLevel: RiskLevel.LOW, viabilityStatus: ViabilityStatus.PENDING,
    viabilityReason: '', updatedAt: 'Pendiente', files: []
  });

  const [actors, setActors] = useState<Actor[]>([]);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [savedCases, setSavedCases] = useState<SavedCase[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setSavedCases(parsed);
      } catch (e) { 
        loadDemoData();
      }
    } else {
      loadDemoData();
    }
  }, []);

  const logout = () => {
    setUser(null);
    resetAll();
  };

  const loadDemoData = () => {
    const demoCases: SavedCase[] = [
      {
        id: "MATRIZ-DEMO-001",
        timestamp: new Date().toISOString(),
        conflictInfo: {
          id: "MATRIZ-DEMO-001",
          title: "Caso de Prueba: Recursos Hídricos",
          departamento: "Lima", provincia: "Lima", distrito: "Santiago de Surco", localidad: "Zona A",
          gestorResponsable: "Analista Demo", problematica: "Disputa por acceso a riego.",
          naturalezaDisputa: "Social", resumen: "Caso base.", situacionActual: "Tensión media.",
          poblacion: 1000, severidad: 30, riskLevel: RiskLevel.LOW,
          viabilityStatus: ViabilityStatus.PENDING, updatedAt: "Ahora", files: []
        },
        actors: [], incidents: []
      }
    ];
    setSavedCases(demoCases);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demoCases));
  };

  const calculateProgress = () => {
    let steps = 0;
    if (conflictInfo.title) steps += 20;
    if (incidents.length > 0) steps += 20;
    if (actors.length > 0) steps += 20;
    if (actors.some(a => a.analisis)) steps += 20;
    if (conflictInfo.viabilityStatus !== ViabilityStatus.PENDING) steps += 20;
    return steps;
  };

  const setConflictInfo = (info: Partial<ConflictExtended>) => {
    setConflictInfoState(prev => ({ ...prev, ...info, updatedAt: new Date().toLocaleTimeString() }));
  };

  const updateActor = (id: string, data: Partial<Actor>) => {
    setActors(prev => prev.map(a => a.id === id ? { ...a, ...data } : a));
  };

  const addActor = (actor: Omit<Actor, 'id'>) => {
    const newActor = { ...actor, id: Math.random().toString(36).substr(2, 9) };
    setActors(prev => [...prev, newActor]);
  };

  const addIncident = (incident: Omit<Incident, 'id'>) => {
    const newIncident = { ...incident, id: Math.random().toString(36).substr(2, 9) };
    setIncidents(prev => [newIncident, ...prev]);
  };

  const saveCurrentCase = () => {
    if (!conflictInfo.title) return;
    const newCase: SavedCase = {
      id: conflictInfo.id,
      timestamp: new Date().toISOString(),
      conflictInfo: { ...conflictInfo },
      actors: [...actors],
      incidents: [...incidents]
    };
    setSavedCases(prev => {
      const updated = [newCase, ...prev.filter(c => c.id !== conflictInfo.id)];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const loadCase = (id: string) => {
    const target = savedCases.find(c => c.id === id);
    if (target) {
      setConflictInfoState(target.conflictInfo);
      setActors(target.actors);
      setIncidents(target.incidents);
    }
  };

  const deleteCase = (id: string) => {
    setSavedCases(prev => {
      const updated = prev.filter(c => c.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const exportCaseToJSON = (id: string) => {
    const target = savedCases.find(c => c.id === id);
    if (!target) return;
    const blob = new Blob([JSON.stringify(target, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CONFLICTO_${target.conflictInfo.title.replace(/\s/g, '_')}.json`;
    a.click();
  };

  const importCaseFromJSON = (file: File): Promise<void> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target?.result as string) as SavedCase;
          setSavedCases(prev => {
            const updated = [imported, ...prev.filter(c => c.id !== imported.id)];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            return updated;
          });
          resolve();
        } catch (err) { reject(err); }
      };
      reader.readAsText(file);
    });
  };

  const resetAll = () => {
    setConflictInfoState({
      id: 'MATRIZ-' + Math.floor(Math.random() * 10000),
      title: '', departamento: '', provincia: '', distrito: '', localidad: '',
      gestorResponsable: user?.name || '', problematica: '', naturalezaDisputa: '',
      resumen: '', situacionActual: '', poblacion: 0, severidad: 0,
      riskLevel: RiskLevel.LOW, viabilityStatus: ViabilityStatus.PENDING,
      viabilityReason: '', updatedAt: 'Nuevo', files: []
    });
    setActors([]);
    setIncidents([]);
  };

  return (
    <ConflictContext.Provider value={{ 
      user, setUser, logout, conflictInfo, actors, incidents, savedCases,
      setConflictInfo, updateActor, addActor, addIncident, 
      saveCurrentCase, loadCase, deleteCase, resetAll,
      exportCaseToJSON, importCaseFromJSON, calculateProgress, loadDemoData
    }}>
      {children}
    </ConflictContext.Provider>
  );
};

export const useConflict = () => {
  const context = useContext(ConflictContext);
  if (!context) throw new Error('useConflict debe ser usado dentro de un ConflictProvider');
  return context;
};
