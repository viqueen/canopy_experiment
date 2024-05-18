import React, { createContext, PropsWithChildren, useContext } from "react";

interface ConnectApi {}

const ConnectApiContext = createContext<ConnectApi>({});

const useConnectApi = () => useContext(ConnectApiContext);

const ConnectApiProvider = ({ children }: PropsWithChildren) => {
  return (
    <ConnectApiContext.Provider value={{}}>
      {children}
    </ConnectApiContext.Provider>
  );
};

export { useConnectApi, ConnectApiProvider };
