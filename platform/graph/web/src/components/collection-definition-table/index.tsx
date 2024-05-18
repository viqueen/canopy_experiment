import React from "react";
import { GraphV1Model } from "@canopy/api-web-sdk";
import { DataGrid, GridColDef } from "@mui/x-data-grid";

interface CollectionDefinitionTableProps {
  definitions: Array<GraphV1Model.CollectionDefinition>;
}

const columns: GridColDef[] = [
  { field: "id", headerName: "ID", width: 200 },
  { field: "name", headerName: "Name", width: 200 },
];

const CollectionDefinitionTable = ({
  definitions,
}: CollectionDefinitionTableProps) => {
  const rows = definitions.map((definition) => ({
    id: definition.id,
    name: definition.name,
  }));
  return <DataGrid columns={columns} rows={rows} autoHeight={true} />;
};

export { CollectionDefinitionTable };
