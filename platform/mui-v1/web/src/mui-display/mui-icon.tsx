import React from "react";
import { MuiV1DisplayIcon, MuiV1DisplayColor } from "@canopy/api-web-sdk";
import { People, Settings, Workspaces, Forest } from "@mui/icons-material";
import type { SxProps } from "@mui/material";
import { muiColor } from "./mui-color";

interface MuiIconProps {
  icon?: MuiV1DisplayIcon.Icon;
  sx?: SxProps;
  color?: MuiV1DisplayColor.Color;
}

const MUiIcon = ({ icon, sx, color }: MuiIconProps) => {
  if (!icon) {
    return null;
  }
  const targetColor = muiColor(color ? color : icon.color);
  switch (icon.type) {
    case MuiV1DisplayIcon.IconType.SETTINGS:
      return <Settings color={targetColor} sx={sx} />;
    case MuiV1DisplayIcon.IconType.WORKSPACES:
      return <Workspaces color={targetColor} sx={sx} />;
    case MuiV1DisplayIcon.IconType.PEOPLE:
      return <People color={targetColor} sx={sx} />;
    case MuiV1DisplayIcon.IconType.FOREST:
      return <Forest color={targetColor} sx={sx} />;
  }
};

export { MUiIcon };
