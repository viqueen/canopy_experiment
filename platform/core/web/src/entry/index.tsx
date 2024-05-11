import React from "react";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { createRoot, hydrateRoot } from "react-dom/client";
import { CoreApp } from "./core-app";

const Core = () => {
  const theme = createTheme({ palette: { mode: "dark" } });
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CoreApp />
    </ThemeProvider>
  );
};

const rootContainer = document.querySelector("#root");
if (rootContainer) {
  if (rootContainer.hasChildNodes()) {
    hydrateRoot(rootContainer, <Core />);
  } else {
    createRoot(rootContainer).render(<Core />);
  }
}
