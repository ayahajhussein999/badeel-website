import { createContext, useEffect, useState } from "react";
import WebsiteService from "../api/website-service";

const AuthContext = createContext(null);

const getSavedItem = (key) => {
  return (
    localStorage.getItem(key) ||
    sessionStorage.getItem(key)
  );
};

const removeSavedItems = () => {
  ["accessToken", "refreshToken", "user"].forEach((key) => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  });
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = getSavedItem("user");

    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const accessToken = getSavedItem("accessToken");

      if (!accessToken) {
        setIsCheckingAuth(false);
        return;
      }

      try {
        const data = await WebsiteService.getCurrentUser();
        const currentUser = data.user ?? data;

        setUser(currentUser);

        const storage = localStorage.getItem("accessToken")
          ? localStorage
          : sessionStorage;

        storage.setItem("user", JSON.stringify(currentUser));
      } catch (error) {
        if (
          error.response?.status === 401 ||
          error.response?.status === 403
        ) {
          removeSavedItems();
          setUser(null);
        }
      } finally {
        setIsCheckingAuth(false);
      }
    };

    checkAuth();
  }, []);

  const logout = async () => {
  try {
    await WebsiteService.logout();
  } catch (error) {
    console.error("Logout API error:", error);
  } finally {
    removeSavedItems();
    setUser(null);
  }
};

  const value = {
    user,
    setUser,
    logout,
    isAuthenticated: !!user,
    isCheckingAuth,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;