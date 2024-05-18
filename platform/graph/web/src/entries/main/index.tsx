import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ConnectApiProvider } from "../../context-providers";
import { GraphApp } from "./graph-app";

const GraphAppWrapper = () => {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <ConnectApiProvider>
        <GraphApp />
      </ConnectApiProvider>
    </QueryClientProvider>
  );
};

export default GraphAppWrapper;
