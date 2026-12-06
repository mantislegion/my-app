import { useEffect, useState } from 'react';

const FONT_SIZE_STORAGE_KEY = 'fontSize';
const FONT_SIZE_OPTIONS = [14, 16, 18, 20, 22, 24];
const DEFAULT_FONT_SIZE = 16;

function loadFontSize() {
  try {
    const savedFontSize = localStorage.getItem(FONT_SIZE_STORAGE_KEY);
    const parsedFontSize = Number(savedFontSize);
    const fontSize = FONT_SIZE_OPTIONS.includes(parsedFontSize)
      ? parsedFontSize
      : DEFAULT_FONT_SIZE;

    return { fontSize, error: '' };
  } catch (error) {
    return {
      fontSize: DEFAULT_FONT_SIZE,
      error: `Font size preference could not be loaded: ${error.message}`,
    };
  }
}

export default function useFontSize() {
  const [preference, setPreference] = useState(loadFontSize);

  useEffect(() => {
    document.documentElement.style.setProperty(
      '--app-font-size',
      `${preference.fontSize}px`,
    );

    try {
      localStorage.setItem(FONT_SIZE_STORAGE_KEY, String(preference.fontSize));
      setPreference((currentPreference) =>
        currentPreference.error
          ? { ...currentPreference, error: '' }
          : currentPreference,
      );
    } catch (error) {
      setPreference((currentPreference) => ({
        ...currentPreference,
        error: `Font size preference could not be saved: ${error.message}`,
      }));
    }
  }, [preference.fontSize]);

  const setFontSize = (fontSize) => {
    setPreference((currentPreference) => ({
      ...currentPreference,
      fontSize,
    }));
  };

  return {
    fontSize: preference.fontSize,
    setFontSize,
    error: preference.error,
  };
}
