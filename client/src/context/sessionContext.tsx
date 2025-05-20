import { createContext } from "react";

export type User = {
  username: string;
  email: string;
  category: string;
} | null;

export type SessionContextType = {
  user: User;
  setUser: (user: User) => void;
};

export const SessionContext = createContext<SessionContextType | undefined>(undefined);
