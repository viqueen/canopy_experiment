package app_db

import "context"

type EntityDb[ENTITY interface{}] interface {
	Reader() EntityDbReader[ENTITY]
	Writer() EntityDbWriter[ENTITY]
}

type PageInfo struct {
	Offset int32
	Limit  int32
}

type EntityDbReader[ENTITY interface{}] interface {
	ReadOne(ctx context.Context, id string) (*ENTITY, error)
	ReadMany(ctx context.Context, pageInfo PageInfo) ([]*ENTITY, error)
}

type EntityDbWriter[ENTITY interface{}] interface {
	WriteOne(ctx context.Context, id string, entity ENTITY) (*ENTITY, error)
	DeleteOne(ctx context.Context, id string) (*ENTITY, error)
}
