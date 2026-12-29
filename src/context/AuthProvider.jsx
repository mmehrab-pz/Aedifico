"use client";

import React, { createContext, useState, useEffect } from "react";
export const AuthContext = createContext();
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const setLoggedInUser = (loggedInUser) => {
    setUser(loggedInUser);
    setIsAuthenticated(true);

    localStorage.setItem("user", JSON.stringify(loggedInUser));
    localStorage.setItem("isAuthenticated", "true");
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);

    localStorage.removeItem("user");
    localStorage.removeItem("isAuthenticated");
  };

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedAuth = localStorage.getItem("isAuthenticated");

    if (savedUser && savedAuth === "true") {
      try {
        const parsedUser = JSON.parse(savedUser);

        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (error) {
        localStorage.removeItem("user");
        localStorage.removeItem("isAuthenticated");
      }
    }
    setIsLoading(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, setLoggedInUser, logout,isLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
}
