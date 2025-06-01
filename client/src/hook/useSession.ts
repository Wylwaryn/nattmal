// Hook personnalisé pour accéder à la session utilisateur à tout moment dans l’app
// Utilise React Context pour stocker les infos de l’utilisateur connecté

import { useContext } from "react";
import { SessionContext } from "../context/sessionContext";

// Hook pour accéder aux données de session (user, setUser)
export const useSession = () => {
  const context = useContext(SessionContext);

  // Sécurité : on s’assure que le hook est utilisé dans un <SessionProvider>
  if (!context) throw new Error("useSession must be used inside SessionProvider");

  return context; // Renvoie { user, setUser }
};
