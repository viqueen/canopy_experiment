import React, { PropsWithChildren } from "react";
import { CoreUxpV1WebModel } from "@canopy/api-web-sdk";
import AddIcon from "@mui/icons-material/Add";
import { Box, Button } from "@mui/material";
import { SideNavigation } from "./side-navigation";
import { TopNavigation } from "./top-navigation";

interface PageLayoutProps {
  topNavigation?: CoreUxpV1WebModel.TopNavigation;
  sideNavigation?: CoreUxpV1WebModel.SideNavigation;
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
