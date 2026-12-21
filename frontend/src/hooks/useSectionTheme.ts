import { createContext, useContext } from 'react';

export interface SectionThemeContextValue {
  activeThemeKey: string | null;
  setScrollTheme: (key: string | null) => void;
}

export const SectionThemeContext = createContext<SectionThemeContextValue>({
  activeThemeKey: null,
  setScrollTheme: () => undefined,
});

export function useSectionTheme(): SectionThemeContextValue {
  return useContext(SectionThemeContext);
}
