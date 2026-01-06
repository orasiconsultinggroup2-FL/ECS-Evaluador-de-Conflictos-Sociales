
export enum RiskLevel {
  LOW = 'Bajo',
  MEDIUM = 'Medio',
  HIGH = 'Alto',
  CRITICAL = 'Crítico'
}

export enum ViabilityStatus {
  ACCEPTED = 'Caso Aceptado',
  REJECTED = 'Caso No Viable',
  NEED_INFO = 'Requiere Más Información',
  PENDING = 'Pendiente de Evaluación'
}

export enum ActorStance {
  HARDLINER = 'Radical',
  CONDITIONAL = 'Condicional',
  NEUTRAL = 'Neutral',
  CONCILIATORY = 'Conciliador'
}

export type UserType = 'orasi' | 'company' | 'community';

export interface User {
  name: string;
  role: string;
  institution: string;
  type: UserType;
}

export interface AttachedFile {
  id: string;
  name: string;
  type: string;
  size: string;
  url: string;
}

export interface ActorAnalysis {
  comunicacion: string;
  relaciones: string;
  intereses: string;
  alternativas: string;
  opciones: string;
  legitimidad: string;
  compromisos: string;
}

export interface Actor {
  id: string;
  name: string;
  type: string;
  stance: ActorStance;
  influence: number;
  posiciones?: string;
  intereses?: string; 
  sintesis?: string;
  analisis?: ActorAnalysis;
}

export interface Conflict {
  id: string;
  title: string;
  departamento: string;
  provincia: string;
  distrito: string;
  localidad: string;
  gestorResponsable: string;
  problematica: string; 
  naturalezaDisputa: string;
  situacionActual: string;
  riskLevel: RiskLevel;
  viabilityStatus: ViabilityStatus;
  viabilityReason?: string;
  updatedAt: string;
  files?: AttachedFile[]; // Nuevo campo para adjuntos
}

export interface Incident {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'Violencia' | 'Negociación';
  impact: 'Bajo' | 'Medio' | 'Alto';
}
