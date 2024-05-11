import React from "react";
import { Alert, LinearProgress } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useConnectApi } from "../context-providers";

const CoreApp = () => {
  const { uxpV1Client } = useConnectApi();

  const { data, isLoading, error } = useQuery({
    queryKey: ["core.uxp.v1.web"],
    queryFn: async () => {
      return await uxpV1Client.getWebUxp({});
    },
  });

  return (
    <>
      {isLoading && <LinearProgress />}
      {!isLoading && error && (
        <Alert severity="error" variant="filled">
          {error.message}
        </Alert>
      )}
      {!isLoading && !error && <div>{JSON.stringify(data)}</div>}
    </>
  );
};

export { CoreApp };
