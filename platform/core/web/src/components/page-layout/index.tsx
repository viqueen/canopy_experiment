import React, { PropsWithChildren, useState } from "react";
import { CoreUxpV1WebModel } from "@canopy/api-web-sdk";
import { Box, Fab, Paper } from "@mui/material";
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
  const [sideNavOpen, setSideNavOpen] = useState<boolean>(true);
  const handleSideNavToggle = () => {
    setSideNavOpen(!sideNavOpen);
  };

  return (
    <Box sx={{ display: "flex" }}>
      {topNavigation && (
        <TopNavigation data={topNavigation} actions={{ handleSideNavToggle }} />
      )}
      {sideNavigation && (
        <SideNavigation data={{ sideNav: sideNavigation, sideNavOpen }} />
      )}
      <Paper
        component="main"
        elevation={2}
        square={false}
        sx={{
          flexGrow: 1,
          mt: 8,
          mr: 4,
          ml: 2,
          p: 3,
        }}
      >
        {children}
      </Paper>
    </Box>
  );
};

export type { PageLayoutProps };
export { PageLayout };
