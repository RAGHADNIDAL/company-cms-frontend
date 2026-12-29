import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { apiRequest } from "./api";

// What the website shows when a setting is empty. Emptying a setting in the
// dashboard brings the website back to exactly these values.
export const DEFAULT_SETTINGS = {
  site_name: "Ebtikar AI",
  logo_image: null,
  home_image: null,
  contact_email: "Devebtikar@gmail.com",
  contact_phone: null,
  address: "bldr space, Amman, Jordan",
  opening_hours: null,
  instagram_url: null,
  linkedin_url: null,
  facebook_url: null,
};

// Keep the saved value when there is one, otherwise the default
function withDefaults(saved) {
  const merged = { ...DEFAULT_SETTINGS };
  Object.keys(DEFAULT_SETTINGS).forEach((key) => {
    if (saved[key] !== null && saved[key] !== undefined && saved[key] !== "") {
      merged[key] = saved[key];
    }
  });
  return merged;
}

const SiteSettingsContext = createContext({ settings: DEFAULT_SETTINGS, reload: () => {} });

export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  const reload = useCallback(() => {
    apiRequest("/settings")
      .then((data) => setSettings(withDefaults(data)))
      .catch(() => {
        // If the backend can't be reached, the website keeps the defaults
      });
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return (
    <SiteSettingsContext.Provider value={{ settings, reload }}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}