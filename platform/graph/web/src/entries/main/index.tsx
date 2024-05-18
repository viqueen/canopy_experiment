import React from "react";
import { ConnectApiProvider } from "../../context-providers";
import { GraphApp } from "./graph-app";

const GraphAppWrapper = () => {
  return (
    <ConnectApiProvider>
      <GraphApp />
    </ConnectApiProvider>
  );
};

export default GraphAppWrapper;
