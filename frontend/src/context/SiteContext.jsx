import { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import {
  DEFAULT_SETTINGS,
  FALLBACK_PROJECTS,
  FALLBACK_SERVICES,
} from '../data/fallbackData';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const [featuredProjects, setFeaturedProjects] = useState(
    FALLBACK_PROJECTS.filter((p) => p.featured)
  );
  const [loadedFromApi, setLoadedFromApi] = useState(false);

  const refreshBootstrap = async () => {
    try {
      const data = await apiRequest('/api/public/bootstrap');
      if (data.settings) setSettings(data.settings);
      if (data.services?.length) setServices(data.services);
      if (data.featuredProjects?.length) setFeaturedProjects(data.featuredProjects);
      setLoadedFromApi(true);
    } catch {
      // Keep verified fallback corporate data when backend DB is offline
    }
  };

  useEffect(() => {
    refreshBootstrap();
  }, []);

  return (
    <SiteContext.Provider
      value={{ settings, services, featuredProjects, loadedFromApi, refreshBootstrap }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
