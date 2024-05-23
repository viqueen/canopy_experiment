import React, { useState } from "react";
import { GraphV1Model, GraphV1Service } from "@canopy/api-web-sdk";
import { CollectionDefinition } from "@canopy/api-web-sdk/dist/graph/v1/model_pb";
import { CreateCollectionDefinitionRequest } from "@canopy/api-web-sdk/dist/graph/v1/service_pb";
import { ProtoFormDialog } from "@canopy/shared-web-sdk";
import AddIcon from "@mui/icons-material/Add";
import { Button, Stack } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { useConnectApi } from "../../context-providers";

interface CollectionDefinitionHeaderProps {
  dispatch: {
    collectionDefinitionCreated: () => Promise<void>;
  };
}

const CollectionDefinitionHeader = ({
  dispatch,
}: CollectionDefinitionHeaderProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const { graphV1Client } = useConnectApi();
  const mutation = useMutation<
    GraphV1Service.CreateCollectionDefinitionResponse,
    Error,
    GraphV1Service.CreateCollectionDefinitionRequest
  >({
    mutationKey: ["createCollectionDefinition"],
    mutationFn: async (request) => {
      return await graphV1Client.createCollectionDefinition(request);
    },
  });

  const onCreateCollectionDefinition = () => {
    setIsDialogOpen(true);
  };

  const data = {
    fields: GraphV1Model.CollectionDefinition.fields,
    isOpen: isDialogOpen,
    title: "Create Collection Definition",
  };

  const actions = {
    closeDialog: () => setIsDialogOpen(false),
    submitForm: (form: Record<string, unknown>) => {
      mutation.mutate(
        new CreateCollectionDefinitionRequest({
          definition: new CollectionDefinition(form),
        }),
        {
          onSettled: () => {
            setIsDialogOpen(false);
          },
          onSuccess: () => {
            dispatch.collectionDefinitionCreated();
          },
        },
      );
    },
  };

  return (
    <Stack direction="row-reverse">
      <Button
        size-="small"
        variant="contained"
        color="primary"
        startIcon={<AddIcon />}
        onClick={onCreateCollectionDefinition}
      >
        Collection Definition
      </Button>
      <ProtoFormDialog data={data} actions={actions} />
    </Stack>
  );
};

export { CollectionDefinitionHeader };
