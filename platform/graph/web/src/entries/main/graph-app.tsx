import React from "react";
import AddIcon from "@mui/icons-material/Add";
import {
  Alert,
  Button,
  CircularProgress,
  Container,
  Stack,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { CollectionDefinitionTable } from "../../components";
import { useConnectApi } from "../../context-providers";

const GraphApp = () => {
  const { graphV1Client } = useConnectApi();
  const { data, error, isLoading } = useQuery({
    queryKey: ["listCollectionDefinitions"],
    queryFn: async () => {
      return await graphV1Client.listCollectionDefinitions({});
    },
  });
  return (
    <Container maxWidth="lg">
      <Stack direction="column" spacing={2}>
        <Stack direction="row" spacing={2}>
          <Button
            size-="small"
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
          >
            Collection Definition
          </Button>
        </Stack>
        <>
          {isLoading && <CircularProgress />}
          {!isLoading && error && (
            <Alert severity="error">{error.message}</Alert>
          )}
          {!isLoading && !error && data && (
            <CollectionDefinitionTable definitions={data.definitions} />
          )}
        </>
      </Stack>
    </Container>
  );
};

export { GraphApp };
