import React from "react";
import { CoreUxpV1WebModel } from "@canopy/api-web-sdk";
import { AppBar, Box, Toolbar, Typography } from "@mui/material";

interface TopNavigationProps {
  data: CoreUxpV1WebModel.TopNavigation;
}

const TopNavigation = ({ data }: TopNavigationProps) => {
  return (
    <AppBar
      position="fixed"
      sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
    >
      <Box>
        <Toolbar variant="dense">
          <Typography
            component="a"
            sx={{
              display: { xs: "flex", md: "flex" },
              fontFamily: "monospace",
              fontWeight: 700,
              color: "inherit",
              textDecoration: "none",
              marginRight: 2,
            }}
            href="/"
          >
            {data.title}
          </Typography>
        </Toolbar>
      </Box>
    </AppBar>
  );
};

export { TopNavigation };
