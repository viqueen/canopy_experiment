import React from "react";

import { CoreUxpV1WebModel } from "@canopy/api-web-sdk";
import {
  Box,
  CSSObject,
  Drawer as MuiDrawer,
  styled,
  Theme,
  Toolbar,
  useTheme,
} from "@mui/material";
import { drawerWidth } from "../constants";
import { SideNavigationSection } from "./side-navigation-section";

interface SideNavigationProps {
  data: {
    sideNav: CoreUxpV1WebModel.SideNavigation;
    sideNavOpen: boolean;
  };
}

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
  borderRight: "none",
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
  borderRight: "none",
});

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": closedMixin(theme),
  }),
}));

const SideNavigation = ({ data }: SideNavigationProps) => {
  return (
    <Drawer variant="permanent" open={data.sideNavOpen}>
      <Toolbar />
      <Box sx={{ overflow: "auto" }}>
        {data.sideNav.sections.map((section) => (
          <div key={`side-navigation-section-${section.key}`}>
            <SideNavigationSection data={section} />
          </div>
        ))}
      </Box>
    </Drawer>
  );
};

export { SideNavigation };
