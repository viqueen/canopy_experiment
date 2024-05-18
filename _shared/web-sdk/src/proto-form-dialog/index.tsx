import React from "react";
import { FieldList } from "@bufbuild/protobuf";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
} from "@mui/material";
import { ProtoFieldInput } from "./proto-field-input";

interface ProtoFormDialogProps {
  data: {
    fields: FieldList;
    isOpen: boolean;
    title: string;
  };
  actions: {
    closeDialog: () => void;
    submitForm: () => void;
  };
}

const ProtoFormDialog = ({ data, actions }: ProtoFormDialogProps) => {
  return (
    <Dialog
      open={data.isOpen}
      onClose={actions.closeDialog}
      maxWidth="sm"
      fullWidth={true}
    >
      <DialogTitle>{data.title}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 2 }}>
          {data.fields.list().map((field, index) => (
            <ProtoFieldInput key={`field-${index}`} field={field} />
          ))}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={actions.closeDialog} color="secondary">
          Cancel
        </Button>
        <Button
          onClick={actions.submitForm}
          variant="contained"
          color="primary"
        >
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export { ProtoFormDialog };
