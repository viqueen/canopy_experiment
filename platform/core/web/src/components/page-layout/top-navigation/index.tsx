import React from "react";
import { CoreUxpV1WebModel, MuiV1DisplayColor } from "@canopy/api-web-sdk";
import { MUiIcon } from "@canopy/platform-mui-v1-web";
import MenuIcon from "@mui/icons-material/Menu";
import {
  AppBar,
  Box,
  IconButton,
  Toolbar,
  Typography,
  useTheme,
} from "@mui/material";
import { NotificationSection } from "./notification-section";
import { ProfileSection } from "./profile-section";
import { SearchSection } from "./search-section";
import { ThemeSection } from "./theme-section";

interface TopNavigationProps {
  data: CoreUxpV1WebModel.TopNavigation;
  actions: {
    handleSideNavToggle: () => void;
  };
}

const TopNavigation = ({ data, actions }: TopNavigationProps) => {
  const theme = useTheme();
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        zIndex: theme.zIndex.drawer + 1,
        bgcolor: theme.palette.background.default,
      }}
    >
      <Box>
        <Toolbar variant="dense">
          {data.logo && (
            <MUiIcon icon={data.logo} color={MuiV1DisplayColor.Color.PRIMARY} />
          )}
          <Typography
            component="a"
            sx={{
              display: { xs: "flex", md: "flex" },
              fontFamily: "monospace",
              fontWeight: 700,
              textDecoration: "none",
              marginLeft: 1,
              marginRight: 2,
              color: theme.palette.text.primary,
            }}
            href="/"
          >
            {data.title}
          </Typography>
          <IconButton onClick={actions.handleSideNavToggle}>
            <MenuIcon />
          </IconButton>
          <SearchSection />
          <Box sx={{ flexGrow: 1 }}></Box>
          <Box sx={{ flexGrow: 1 }}></Box>
          <NotificationSection />
          <ProfileSection />
          <ThemeSection />
        </Toolbar>
      </Box>
    </AppBar>
  );
};

export { TopNavigation };
