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
import {
  CollectionDefinitionHeader,
  CollectionDefinitionTable,
} from "../../components";
import { useConnectApi } from "../../context-providers";

const GraphApp = () => {
  const { graphV1Client } = useConnectApi();
  const { data, error, isLoading, refetch } = useQuery({
    queryKey: ["listCollectionDefinitions"],
    queryFn: async () => {
      return await graphV1Client.listCollectionDefinitions({});
    },
  });

  const collectionDefinitionCreated = async () => {
    await refetch();
  };

  return (
    <Container maxWidth="lg">
      <Stack direction="column" spacing={2}>
        <CollectionDefinitionHeader
          dispatch={{ collectionDefinitionCreated }}
        />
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
