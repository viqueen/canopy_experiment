import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import { TextField } from "@mui/material";

const SearchSection = () => {
  return (
    <TextField
      variant="outlined"
      placeholder="Search"
      size="small"
      sx={{ width: 400 }}
      InputProps={{
        startAdornment: <SearchIcon />,
      }}
    />
  );
};

export { SearchSection };
