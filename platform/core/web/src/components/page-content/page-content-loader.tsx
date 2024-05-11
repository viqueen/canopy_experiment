import React, { Suspense } from "react";
import { CircularProgress } from "@mui/material";
import { gateway } from "../gateway";

interface PageContentLoaderProps {
  pluginKey: string;
  pageKey: string;
}

const PageContentLoader = ({ pluginKey, pageKey }: PageContentLoaderProps) => {
  const pageId = `page-content-${pluginKey}-${pageKey}`;
  const RemoteComponent = React.lazy(
    () => import(`${gateway.webUiPluginsUrl}/${pluginKey}/${pageKey}/app.js`),
  );
  return (
    <div id={pageId}>
      <Suspense fallback={<CircularProgress />}>
        <RemoteComponent />
      </Suspense>
    </div>
  );
};

export type { PageContentLoaderProps };
export { PageContentLoader };
