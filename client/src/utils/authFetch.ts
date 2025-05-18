// utils/authFetch.ts

/**
 * authFetch : une alternative à fetch() qui ajoute automatiquement le JWT
 * et tente de le rafraîchir si le token est expiré.
 */

export const authFetch = async (
  input: RequestInfo,
  init: RequestInit = {}
): Promise<Response> => {
  const accessToken = localStorage.getItem("accessToken");
  const refreshToken = localStorage.getItem("refreshToken");

  // Ajouter le token si présent
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(init.headers as Record<string, string>),
  };

  if (accessToken) {
    headers["Authorization"] = `Bearer ${accessToken}`;
  }

  const response = await fetch(input, {
    ...init,
    headers,
  });

  if (response.status !== 401 || !refreshToken) return response;

  // Si 401 : essayer de refresh
  const refreshResponse = await fetch("/api/token/refresh/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh: refreshToken }),
  });

  if (!refreshResponse.ok) {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    return response; // retour 401 inchangé
  }

  const newTokens = await refreshResponse.json();
  localStorage.setItem("accessToken", newTokens.access);

  // Rejouer la requête initiale avec nouveau token
  return fetch(input, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${newTokens.access}`,
      ...(init.headers || {}),
    },
  });
};
