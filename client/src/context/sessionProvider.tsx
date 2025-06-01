// Ce composant fournit le contexte de session utilisateur à toute l’application
// Il est basé sur le contexte défini dans sessionContext.ts

import { useEffect, useState } from "react";
import { SessionContext, User } from "./sessionContext";
import { authFetch } from "../utils/authFetch";

// Le provider prend en charge tous les enfants de l’app
export const SessionProvider = ({ children }: { children: React.ReactNode }) => {
  // Stockage de l’utilisateur courant (null par défaut)
  const [user, setUser] = useState<User>(null);

  useEffect(() => {
    // Fonction qui tente de récupérer les infos utilisateur au chargement
    const fetchUser = async () => {
      const token = localStorage.getItem("accessToken"); // récupère le token JWT
      if (!token) return; // si pas de token, on ne fait rien (user non connecté)

      try {
        const res = await authFetch("/api/me/"); // appelle l'API protégée pour récupérer le profil
        if (!res.ok) throw new Error(); // si erreur, on considère l’utilisateur comme déconnecté
        const data = await res.json();
        setUser(data); // met à jour l’état utilisateur
      } catch {
        setUser(null); // en cas d’échec (token expiré, etc.)
      }
    };

    fetchUser(); // déclenché une fois au montage
  }, []);

  // Fournit le contexte { user, setUser } à tous les enfants
  return (
    <SessionContext.Provider value={{ user, setUser }}>
      {children}
    </SessionContext.Provider>
  );
};
