import React from "react";
import { useParams } from "react-router-dom";
import { NotFound } from "./not-found";
import { PageContentLoader } from "./page-content-loader";

const PageContent = () => {
  const { pluginKey, pageKey } = useParams<{
    pluginKey: string;
    pageKey: string;
  }>();
  if (pluginKey && pageKey) {
    return <PageContentLoader pluginKey={pluginKey} pageKey={pageKey} />;
  }
  return <NotFound />;
};

export { PageContent };
``;
