package graph_service_v1

import (
	graphV1 "_api/go-sdk/graph/v1"
	"context"
)

func (service graphService) GetCollectionDefinition(ctx context.Context, request *graphV1.GetCollectionDefinitionRequest) (*graphV1.GetCollectionDefinitionResponse, error) {
	definition, err := service.collectionDefinitionDb.Reader().ReadOne(ctx, request.GetId())
	if err != nil {
		return nil, err
	}
	return &graphV1.GetCollectionDefinitionResponse{
		Definition: definition,
	}, nil
}
