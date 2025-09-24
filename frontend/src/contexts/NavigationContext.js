import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api";

const NavigationContext = createContext();

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return context;
};

export const NavigationProvider = ({ children }) => {
  const [headerNav, setHeaderNav] = useState([]);
  const [footerNav, setFooterNav] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNavigation = async type => {
    try {
      const response = await api.get(`/navigation/structure/${type}`);
      return response.data;
    } catch (err) {
      console.error(`Error fetching ${type} navigation:`, err);
      setError(err.message);
      return {};
    }
  };

  const loadNavigation = async () => {
    setLoading(true);
    try {
      const [headerData, footerData] = await Promise.all([
        fetchNavigation("header"),
        fetchNavigation("footer"),
      ]);

      setHeaderNav(headerData);
      setFooterNav(footerData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNavigation();
  }, []);

  const value = {
    headerNav,
    footerNav,
    loading,
    error,
    refreshNavigation: loadNavigation,
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
};
 