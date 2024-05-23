import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useMemo,
  useState,
} from "react";
import {
  createTheme,
  CssBaseline,
  PaletteMode,
  ThemeProvider,
} from "@mui/material";

interface ThemeSelector {
  data: { mode: PaletteMode };
  actions: { toggleMode: () => void };
}

const ThemeSelectorContext = createContext<ThemeSelector>({
  data: { mode: "light" },
  actions: { toggleMode: () => {} },
});

const useThemeSelector = () => useContext(ThemeSelectorContext);

const ThemeSelectorProvider = ({ children }: PropsWithChildren) => {
  const [mode, setMode] = useState<PaletteMode>("light");

  const theme = createTheme({ palette: { mode } });

  const toggleMode = () => {
    setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
  };

  const value = useMemo(() => {
    const data = { mode };
    const actions = { toggleMode };
    return { data, actions };
  }, [mode]);

  return (
    <ThemeSelectorContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeSelectorContext.Provider>
  );
};

export { useThemeSelector, ThemeSelectorProvider };
