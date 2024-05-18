package export

import (
	graphV1 "_api/go-sdk/graph/v1"
	"google.golang.org/grpc"
	graphdb "platform/graph/backend/internal/graph-db"
	graphservicev1 "platform/graph/backend/internal/graph-service-v1"
)

func GrpcServices(server *grpc.Server) {
	collectionDefinitionDb := graphdb.NewInMemoryCollectionDefinitionDb()
	graphService := graphservicev1.NewGraphService(collectionDefinitionDb)
	graphV1.RegisterGraphServiceServer(server, graphService)
}
