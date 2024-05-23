import React, { useState } from "react";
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
    submitForm: (form: Record<string, unknown>) => void;
  };
}

const ProtoFormDialog = ({ data, actions }: ProtoFormDialogProps) => {
  const [form, setForm] = useState({} as Record<string, unknown>);
  const handleFieldChange = (field: string, value: unknown) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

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
            <ProtoFieldInput
              key={`field-${index}`}
              field={field}
              onFieldChange={handleFieldChange}
            />
          ))}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={actions.closeDialog} color="secondary">
          Cancel
        </Button>
        <Button
          onClick={() => actions.submitForm(form)}
          variant="contained"
          color="primary"
        >
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export type { ProtoFormDialogProps };
export { ProtoFormDialog };
