// Création d’un contexte React pour la gestion de session utilisateur
// Ce contexte permettra d’accéder aux informations de l’utilisateur
// (identité, rôle, email...) depuis n’importe quel composant de l’app.

import { createContext } from "react";

// Type d’un utilisateur : null si non connecté
export type User = {
  username: string;  // Nom d’utilisateur (ou pseudo)
  email: string;     // Email de contact
  category: string;  // Catégorie (ex: 'bénévole', 'artiste', etc.)
} | null;

// Type du contexte de session, contenant :
// - user : l'utilisateur connecté (ou null)
// - setUser : fonction pour mettre à jour l’utilisateur
export type SessionContextType = {
  user: User;
  setUser: (user: User) => void;
};

// Création du contexte initial (valeur par défaut : undefined)
// Il sera fourni dans le composant racine via un <SessionContext.Provider>
export const SessionContext = createContext<SessionContextType | undefined>(undefined);
