package graph_service_v1

import (
	graphV1 "_api/go-sdk/graph/v1"
	appdb "_shared/go-sdk/app-db"
	"context"
)

func (service graphService) ListCollectionDefinitions(ctx context.Context, request *graphV1.ListCollectionDefinitionsRequest) (*graphV1.ListCollectionDefinitionsResponse, error) {
	definitions, err := service.collectionDefinitionDb.Reader().ReadMany(ctx, appdb.PageInfo{})
	if err != nil {
		return nil, err
	}
	return &graphV1.ListCollectionDefinitionsResponse{
		Definitions: definitions,
	}, nil
}
