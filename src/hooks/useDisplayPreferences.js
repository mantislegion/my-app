import { useEffect, useState } from 'react';

const DARK_MODE_STORAGE_KEY = 'darkMode';
const HIGH_CONTRAST_STORAGE_KEY = 'highContrast';

function loadDisplayPreferences() {
  try {
    return {
      darkMode: localStorage.getItem(DARK_MODE_STORAGE_KEY) === 'true',
      highContrast: localStorage.getItem(HIGH_CONTRAST_STORAGE_KEY) === 'true',
      error: '',
    };
  } catch (error) {
    return {
      darkMode: false,
      highContrast: false,
      error: `Display preferences could not be loaded: ${error.message}`,
    };
  }
}

export default function useDisplayPreferences() {
  const [preferences, setPreferences] = useState(loadDisplayPreferences);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = preferences.darkMode ? 'dark' : 'light';
    root.dataset.contrast = preferences.highContrast ? 'high' : 'normal';

    try {
      localStorage.setItem(DARK_MODE_STORAGE_KEY, String(preferences.darkMode));
      localStorage.setItem(
        HIGH_CONTRAST_STORAGE_KEY,
        String(preferences.highContrast),
      );
      setPreferences((currentPreferences) =>
        currentPreferences.error
          ? { ...currentPreferences, error: '' }
          : currentPreferences,
      );
    } catch (error) {
      setPreferences((currentPreferences) => ({
        ...currentPreferences,
        error: `Display preferences could not be saved: ${error.message}`,
      }));
    }
  }, [preferences.darkMode, preferences.highContrast]);

  return {
    ...preferences,
    setDarkMode: (darkMode) =>
      setPreferences((currentPreferences) => ({
        ...currentPreferences,
        darkMode,
      })),
    setHighContrast: (highContrast) =>
      setPreferences((currentPreferences) => ({
        ...currentPreferences,
        highContrast,
      })),
  };
}
