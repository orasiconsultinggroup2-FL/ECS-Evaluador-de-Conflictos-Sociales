import React from 'react';
import { UserType } from './types';

export interface NavItem {
  path: string;
  label: string;
  icon: string;
  minRole?: UserType; 
}

export const NAV_ITEMS: NavItem[] = [
  { path: "/", label: "Panel de Control", icon: "dashboard" },
  { path: "/repository", label: "Repositorio", icon: "database" },
  { path: "/identification", label: "1-5 Identificación", icon: "assignment" },
  { path: "/history", label: "6 Contexto e Historia", icon: "history" },
  { path: "/dynamics", label: "7 Elementos Análisis", icon: "analytics" },
  { path: "/actors", label: "8 Mapeo de Actores", icon: "groups" },
  { path: "/risk", label: "11 Evaluación Riesgos", icon: "security", minRole: "orasi" },
  { path: "/final-report", label: "Informe Final (Matriz)", icon: "description", minRole: "orasi" },
  { path: "/vocabulary", label: "Vocabulario IA", icon: "menu_book" },
  { path: "/guide", label: "Guía y Glosario", icon: "help_center" },
];