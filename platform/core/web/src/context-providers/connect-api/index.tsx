import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useMemo,
} from "react";
import { CoreUxpV1ServiceConnect } from "@canopy/api-web-sdk";
import { createPromiseClient, PromiseClient } from "@connectrpc/connect";
import { createGrpcWebTransport } from "@connectrpc/connect-web";
import { gateway } from "../../components";

interface ConnectApi {
  uxpV1Client: PromiseClient<typeof CoreUxpV1ServiceConnect.UxpService>;
}

const ConnectApiContext = createContext<ConnectApi>({
  uxpV1Client: {} as PromiseClient<typeof CoreUxpV1ServiceConnect.UxpService>,
});

const useConnectApi = () => useContext(ConnectApiContext);

const ConnectApiProvider = ({ children }: PropsWithChildren) => {
  const transport = createGrpcWebTransport({
    baseUrl: gateway.apiPlatformCoreUrl,
    credentials: "include",
  });

  const value = useMemo(() => {
    const uxpV1Client = createPromiseClient(
      CoreUxpV1ServiceConnect.UxpService,
      transport,
    );
    return {
      uxpV1Client,
    };
  }, []);

  return (
    <ConnectApiContext.Provider value={value}>
      {children}
    </ConnectApiContext.Provider>
  );
};

export { useConnectApi, ConnectApiProvider };
