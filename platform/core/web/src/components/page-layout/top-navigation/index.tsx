import React from "react";
import { CoreUxpV1WebModel } from "@canopy/api-web-sdk";
import MenuIcon from "@mui/icons-material/Menu";
import {
  AppBar,
  Box,
  IconButton,
  Toolbar,
  Typography,
  useTheme,
} from "@mui/material";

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
          <Typography
            component="a"
            sx={{
              display: { xs: "flex", md: "flex" },
              fontFamily: "monospace",
              fontWeight: 700,
              textDecoration: "none",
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
        </Toolbar>
      </Box>
    </AppBar>
  );
};

export { TopNavigation };
