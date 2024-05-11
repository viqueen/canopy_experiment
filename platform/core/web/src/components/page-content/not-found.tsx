import React from "react";
import { Alert, AlertTitle, Container } from "@mui/material";

const NotFound = () => {
  return (
    <Container maxWidth="md">
      <Alert severity="error" variant="filled">
        <AlertTitle>Error</AlertTitle>
        Page not found
      </Alert>
    </Container>
  );
};

export { NotFound };
