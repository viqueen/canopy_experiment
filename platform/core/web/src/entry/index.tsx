import React from "react";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { deepOrange } from "@mui/material/colors";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRoot, hydrateRoot } from "react-dom/client";
import { ConnectApiProvider } from "../context-providers";
import { CoreApp } from "./core-app";

const Core = () => {
  const theme = createTheme({
    palette: { mode: "dark", primary: deepOrange },
  });
  const queryClient = new QueryClient();
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <ConnectApiProvider>
          <CoreApp />
        </ConnectApiProvider>
      </QueryClientProvider>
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
