package graph_service_v1

import (
	graphV1 "_api/go-sdk/graph/v1"
	"context"
	"github.com/gofrs/uuid"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

func (service graphService) CreateCollectionDefinition(ctx context.Context, request *graphV1.CreateCollectionDefinitionRequest) (*graphV1.CreateCollectionDefinitionResponse, error) {
	id := uuid.Must(uuid.NewV4()).String()
	created, err := service.collectionDefinitionDb.Writer().WriteOne(ctx, id, *request.GetDefinition())
	if err != nil {
		return nil, status.Errorf(codes.Internal, "failed to create collection definition: %v", err)
	}
	return &graphV1.CreateCollectionDefinitionResponse{
		Definition: created,
	}, nil
}
