import React, { Suspense } from "react";
import { Alert, CircularProgress } from "@mui/material";
import { RemoteComponent } from "@paciolan/remote-component";
import { gateway } from "../gateway";

interface PageContentLoaderProps {
  pluginKey: string;
  pageKey: string;
}

const PageContentLoader = ({ pluginKey, pageKey }: PageContentLoaderProps) => {
  const pageId = `page-content-${pluginKey}-${pageKey}`;
  const pageScriptUrl = `${gateway.webUiPluginsUrl}/${pluginKey}/${pageKey}/app.js`;

  return (
    <div id={pageId}>
      <RemoteComponent
        url={pageScriptUrl}
        render={({ err, Component }) => {
          if (err) {
            return (
              <Alert severity="error" variant="filled">
                {err.message}
              </Alert>
            );
          }
          if (!Component) {
            return <CircularProgress />;
          }
          return <Component />;
        }}
      />
    </div>
  );
};

export type { PageContentLoaderProps };
export { PageContentLoader };
