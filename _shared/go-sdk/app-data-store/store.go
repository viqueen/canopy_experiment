package app_data_store

type EntityStore[ENTITY interface{}] interface {
	Reader() EntityReader[ENTITY]
	Writer() EntityWriter[ENTITY]
}

type PageInfo struct {
	Offset int32
	Limit  int32
}

type EntityReader[ENTITY interface{}] interface {
	ReadOne(id string) (*ENTITY, error)
	ReadMany(pageInfo PageInfo) ([]*ENTITY, error)
}

type EntityWriter[ENTITY interface{}] interface {
	WriteOne(id string, entity ENTITY) (*ENTITY, error)
	DeleteOne(id string) (*ENTITY, error)
}
