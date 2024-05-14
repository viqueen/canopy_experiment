import React from "react";

import { CoreUxpV1WebModel } from "@canopy/api-web-sdk";
import { Box, Drawer, Toolbar } from "@mui/material";
import { SideNavigationSection } from "./side-navigation-section";

interface SideNavigationProps {
  data: CoreUxpV1WebModel.SideNavigation;
}

const drawerWidth = 240;

const SideNavigation = ({ data }: SideNavigationProps) => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box" },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: "auto" }}>
        {data.sections.map((section) => (
          <div key={`side-navigation-section-${section.key}`}>
            <SideNavigationSection data={section} />
          </div>
        ))}
      </Box>
    </Drawer>
  );
};

export { SideNavigation };
