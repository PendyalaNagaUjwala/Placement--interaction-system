import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const storageKey = 'pi_auth_user';

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setUser(JSON.parse(raw));
    } catch (e) {
      console.error('Failed to read auth from storage', e);
    }
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem(storageKey, JSON.stringify(user));
    else localStorage.removeItem(storageKey);
  }, [user]);

  function login({ email, role }) {
    // For a prototype: accept any non-empty email and role
    if (!email) return { error: 'Email is required.' };
    const newUser = { email, role, displayName: email.split('@')[0] };
    setUser(newUser);
    return { ok: true };
  }

  function signup({ name, email, password, role }) {
    // simple local sign up: validate fields and "create" user
    if (!name || !email || !password) return { error: 'Please fill all fields.' };
    const newUser = { name, email, role, displayName: name };
    setUser(newUser);
    return { ok: true };
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
