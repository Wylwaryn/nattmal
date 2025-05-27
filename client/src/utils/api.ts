export const baseUrl = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export const api = (endpoint: string) => `${baseUrl}/api/${endpoint}`;
