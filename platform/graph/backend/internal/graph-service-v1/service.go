package graph_service_v1

import (
	graphV1 "_api/go-sdk/graph/v1"
	appdb "_shared/go-sdk/app-db"
)

type graphService struct {
	graphV1.UnimplementedGraphServiceServer
	collectionDefinitionDb appdb.EntityDb[graphV1.CollectionDefinition]
}

func NewGraphService(collectionDefinitionDb appdb.EntityDb[graphV1.CollectionDefinition]) graphV1.GraphServiceServer {
	return &graphService{
		collectionDefinitionDb: collectionDefinitionDb,
	}
}
