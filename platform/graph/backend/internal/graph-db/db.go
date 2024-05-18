package graph_db

import (
	graphV1 "_api/go-sdk/graph/v1"
	appdb "_shared/go-sdk/app-db"
)

func NewInMemoryCollectionDefinitionDb() appdb.EntityDb[graphV1.CollectionDefinition] {
	return appdb.NewInMemoryEntityDb[graphV1.CollectionDefinition]()
}
