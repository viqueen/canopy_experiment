import React from "react";
import { Alert, LinearProgress } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { PageLayout } from "../components";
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
      {!isLoading && !error && data && (
        <PageLayout
          topNavigation={data.webUxp?.topNavigation}
          sideNavigation={data.webUxp?.sideNavigation}
        />
      )}
    </>
  );
};

export { CoreApp };
