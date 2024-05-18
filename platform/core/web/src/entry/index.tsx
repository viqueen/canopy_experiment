import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRoot, hydrateRoot } from "react-dom/client";
import {
  ConnectApiProvider,
  ThemeSelectorProvider,
} from "../context-providers";
import { CoreApp } from "./core-app";

const Core = () => {
  const queryClient = new QueryClient();
  return (
    <ThemeSelectorProvider>
      <QueryClientProvider client={queryClient}>
        <ConnectApiProvider>
          <CoreApp />
        </ConnectApiProvider>
      </QueryClientProvider>
    </ThemeSelectorProvider>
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
