import React, { useState } from "react";
import { GraphV1Model } from "@canopy/api-web-sdk";
import { ProtoFormDialog } from "@canopy/shared-web-sdk";
import AddIcon from "@mui/icons-material/Add";
import { Button, Stack } from "@mui/material";

const CollectionDefinitionHeader = () => {
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);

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
    submitForm: () => {
      console.log("submit form");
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
