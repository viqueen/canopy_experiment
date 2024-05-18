import React from "react";
import EmojiObjectsIcon from "@mui/icons-material/EmojiObjects";
import TipsAndUpdatesIcon from "@mui/icons-material/TipsAndUpdates";
import { IconButton } from "@mui/material";
import { yellow } from "@mui/material/colors";
import { useThemeSelector } from "../../../../context-providers";

const ThemeSection = () => {
  const { data, actions } = useThemeSelector();
  return (
    <IconButton onClick={actions.toggleMode}>
      {data.mode === "dark" ? (
        <TipsAndUpdatesIcon sx={{ color: yellow.A700 }} />
      ) : (
        <EmojiObjectsIcon />
      )}
    </IconButton>
  );
};

export { ThemeSection };
