import React from "react";
import { MuiV1DisplayIcon } from "@canopy/api-web-sdk";
import { People, Settings, Workspaces, Forest } from "@mui/icons-material";
import type { SxProps } from "@mui/material";
import { muiColor } from "./mui-color";

interface MuiIconProps {
  icon?: MuiV1DisplayIcon.Icon;
  sx?: SxProps;
}

const MUiIcon = ({ icon, sx }: MuiIconProps) => {
  if (!icon) {
    return null;
  }
  switch (icon.type) {
    case MuiV1DisplayIcon.IconType.SETTINGS:
      return <Settings color={muiColor(icon.color)} sx={sx} />;
    case MuiV1DisplayIcon.IconType.WORKSPACES:
      return <Workspaces color={muiColor(icon.color)} sx={sx} />;
    case MuiV1DisplayIcon.IconType.PEOPLE:
      return <People color={muiColor(icon.color)} sx={sx} />;
    case MuiV1DisplayIcon.IconType.FOREST:
      return <Forest color={muiColor(icon.color)} sx={sx} />;
  }
};

export { MUiIcon };
