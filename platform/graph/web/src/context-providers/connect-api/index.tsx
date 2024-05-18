import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useMemo,
} from "react";
import { GraphV1ServiceConnect } from "@canopy/api-web-sdk";
import { createPromiseClient, PromiseClient } from "@connectrpc/connect";
import { createGrpcWebTransport } from "@connectrpc/connect-web";
import { gateway } from "../../components";

interface ConnectApi {
  graphV1Client: PromiseClient<typeof GraphV1ServiceConnect.GraphService>;
}

const ConnectApiContext = createContext<ConnectApi>({
  graphV1Client: {} as PromiseClient<typeof GraphV1ServiceConnect.GraphService>,
});

const useConnectApi = () => useContext(ConnectApiContext);

const ConnectApiProvider = ({ children }: PropsWithChildren) => {
  const transport = createGrpcWebTransport({
    baseUrl: gateway.apiPlatformGraphUrl,
    credentials: "include",
  });

  const value = useMemo(() => {
    const graphV1Client = createPromiseClient(
      GraphV1ServiceConnect.GraphService,
      transport,
    );
    return {
      graphV1Client,
    };
  }, []);
  return (
    <ConnectApiContext.Provider value={value}>
      {children}
    </ConnectApiContext.Provider>
  );
};

export { useConnectApi, ConnectApiProvider };
