import React from "react";
import { CoreUxpV1WebModel } from "@canopy/api-web-sdk";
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
  return (
    <>
      <List>
        {data.items.map((item) => (
          <ListItem key={item.key} disableGutters={true} disablePadding={true}>
            <ListItemButton>
              <ListItemIcon />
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
