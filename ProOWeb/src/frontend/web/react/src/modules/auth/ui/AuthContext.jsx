import { createContext, useContext, useState, useCallback, useEffect, useMemo } from "react";
import { configureProcessRuntimeApiAuth } from "../../processes/runtime/generatedProcessRuntimeApi";

const AuthContext = createContext(null);
const GENERATED_RUNTIME_API_USERNAME = "admin";
const GENERATED_RUNTIME_API_PASSWORD = "admin";

function encodeBasicCredentials(username, password) {
  const raw = String(username || "") + ":" + String(password || "");
  if (typeof globalThis.btoa !== "function") {
    return "";
  }
  return globalThis.btoa(raw);
}

export function AuthProvider({ children }) {
  const [actor, setActor] = useState(() => "");
  const [roleCodes, setRoleCodes] = useState(() => "");
  const [apiUsername, setApiUsername] = useState(() => "");
  const [apiPassword, setApiPassword] = useState(() => "");
  const [apiCredentials, setApiCredentials] = useState(() => "");
  const [isAuthenticated, setIsAuthenticated] = useState(() => false);

  const login = useCallback(({ actor: a, roles, credentials, username, password }) => {
    const nextActor = a || username || "";
    const nextUsername = username || nextActor;
    const nextPassword = password || "";
    const nextCredentials = credentials
      || encodeBasicCredentials(GENERATED_RUNTIME_API_USERNAME, GENERATED_RUNTIME_API_PASSWORD)
      || encodeBasicCredentials(nextUsername, nextPassword);
    setActor(nextActor);
    setRoleCodes(roles || "");
    setApiUsername(nextUsername);
    setApiPassword(nextPassword);
    setApiCredentials(nextCredentials);
    setIsAuthenticated(true);
  }, []);

  const logout = useCallback(() => {
    setActor("");
    setRoleCodes("");
    setApiUsername("");
    setApiPassword("");
    setApiCredentials("");
    setIsAuthenticated(false);
  }, []);

  useEffect(() => {
    configureProcessRuntimeApiAuth({
      basicCredentials: isAuthenticated ? apiCredentials : "",
    });
  }, [apiCredentials, isAuthenticated]);

  const value = useMemo(() => ({
    actor,
    roleCodes,
    apiUsername,
    apiPassword,
    apiCredentials,
    isAuthenticated,
    login,
    logout,
  }), [actor, roleCodes, apiUsername, apiPassword, apiCredentials, isAuthenticated, login, logout]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
