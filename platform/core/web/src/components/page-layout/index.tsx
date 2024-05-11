import React, { PropsWithChildren } from "react";
import { CoreUxpV1Model } from "@canopy/api-web-sdk";
import { Box } from "@mui/material";
import { SideNavigation } from "./side-navigation";
import { TopNavigation } from "./top-navigation";

interface PageLayoutProps {
  topNavigation?: CoreUxpV1Model.WebTopNavigation;
  sideNavigation?: CoreUxpV1Model.WebSideNavigation;
}

const PageLayout = ({
  children,
  topNavigation,
  sideNavigation,
}: PropsWithChildren & PageLayoutProps) => {
  return (
    <Box sx={{ display: "flex" }}>
      {topNavigation && <TopNavigation data={topNavigation} />}
      {sideNavigation && <SideNavigation data={sideNavigation} />}
      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 5 }}>
        {children}
      </Box>
    </Box>
  );
};

export type { PageLayoutProps };
export { PageLayout };
