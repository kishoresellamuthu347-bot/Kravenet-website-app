import { useCallback, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { SectionThemeContext } from '../hooks/useSectionTheme';

export function SectionThemeProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [scrollState, setScrollState] = useState<{
    path: string;
    key: string | null;
  }>({ path: pathname, key: null });

  const setScrollTheme = useCallback(
    (key: string | null) => {
      setScrollState({ path: pathname, key });
    },
    [pathname],
  );

  const activeThemeKey = scrollState.path === pathname ? scrollState.key : null;

  return (
    <SectionThemeContext.Provider value={{ activeThemeKey, setScrollTheme }}>
      {children}
    </SectionThemeContext.Provider>
  );
}

