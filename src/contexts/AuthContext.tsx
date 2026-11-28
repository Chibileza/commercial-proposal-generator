"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { User, AuthState } from "@/types";
import { generateId } from "@/lib/utils";

const AuthContext = createContext<AuthState | undefined>(undefined);

const STORAGE_KEY = "cpg_user";
const USERS_KEY = "cpg_users";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setUser(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const usersRaw = localStorage.getItem(USERS_KEY);
      const users: Record<string, { password: string; name: string; id: string }> =
        usersRaw ? JSON.parse(usersRaw) : {};

      const record = users[email.toLowerCase()];
      if (!record || record.password !== password) {
        return false;
      }

      const u: User = { id: record.id, email: email.toLowerCase(), name: record.name };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
      setUser(u);
      return true;
    } catch {
      return false;
    }
  };

  const register = async (
    email: string,
    password: string,
    name: string
  ): Promise<boolean> => {
    try {
      const usersRaw = localStorage.getItem(USERS_KEY);
      const users: Record<string, { password: string; name: string; id: string }> =
        usersRaw ? JSON.parse(usersRaw) : {};

      const key = email.toLowerCase();
      if (users[key]) {
        return false; // already exists
      }

      const id = generateId();
      users[key] = { password, name, id };
      localStorage.setItem(USERS_KEY, JSON.stringify(users));

      const u: User = { id, email: key, name };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
      setUser(u);
      return true;
    } catch {
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
