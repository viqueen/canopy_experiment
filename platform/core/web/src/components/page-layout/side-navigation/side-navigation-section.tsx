import React from "react";
import { useNavigate } from "react-router-dom";
import { CoreUxpV1WebModel, MuiV1DisplayColor } from "@canopy/api-web-sdk";
import { MUiIcon } from "@canopy/platform-mui-v1-web";
import {
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

interface SideNavigationSectionProps {
  data: CoreUxpV1WebModel.SideNavigationSection;
}

const SideNavigationSection = ({ data }: SideNavigationSectionProps) => {
  const navigate = useNavigate();
  return (
    <>
      <List>
        {data.items.map((item) => (
          <ListItem key={item.key} disableGutters={true} disablePadding={true}>
            <ListItemButton onClick={() => navigate(`/pages/${item.key}`)}>
              <ListItemIcon>
                <MUiIcon
                  icon={item.icon}
                  color={MuiV1DisplayColor.Color.SECONDARY}
                />
              </ListItemIcon>
              <ListItemText primary={item.title} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
    </>
  );
};

export { SideNavigationSection };
