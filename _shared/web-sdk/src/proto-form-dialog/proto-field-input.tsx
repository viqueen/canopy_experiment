import React from "react";
import { FieldInfo, ScalarType } from "@bufbuild/protobuf";
import { TextField } from "@mui/material";

interface ProtoFieldInputProps {
  field: FieldInfo;
  onFieldChange: (field: string, value: unknown) => void;
}

const ProtoFieldInput = ({ field, onFieldChange }: ProtoFieldInputProps) => {
  switch (field.kind) {
    case "scalar":
      if (field.T === ScalarType.STRING) {
        return (
          <TextField
            key={field.jsonName}
            label={field.jsonName}
            name={field.jsonName}
            required={field.req}
            onChange={(e) => onFieldChange(field.jsonName, e.target.value)}
          />
        );
      } else {
        return null;
      }
    default:
      return null;
  }
};

export { ProtoFieldInput };
