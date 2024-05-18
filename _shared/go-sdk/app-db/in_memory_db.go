package app_db

import (
	"context"
	"fmt"
)

type InMemoryEntityDb[ENTITY interface{}] struct {
	reader EntityDbReader[ENTITY]
	writer EntityDbWriter[ENTITY]
}

func (store InMemoryEntityDb[ENTITY]) Reader() EntityDbReader[ENTITY] {
	return store.reader
}

func (store InMemoryEntityDb[ENTITY]) Writer() EntityDbWriter[ENTITY] {
	return store.writer
}

func NewInMemoryEntityDb[ENTITY interface{}]() InMemoryEntityDb[ENTITY] {
	entities := make(map[string]ENTITY)
	return InMemoryEntityDb[ENTITY]{
		reader: NewInMemoryEntityDbReader[ENTITY](entities),
		writer: NewInMemoryEntityDbWriter[ENTITY](entities),
	}
}

type InMemoryEntityDbReader[ENTITY interface{}] struct {
	entities map[string]ENTITY
}

func NewInMemoryEntityDbReader[ENTITY interface{}](entities map[string]ENTITY) InMemoryEntityDbReader[ENTITY] {
	return InMemoryEntityDbReader[ENTITY]{entities: entities}
}

func (reader InMemoryEntityDbReader[ENTITY]) ReadOne(_ context.Context, id string) (*ENTITY, error) {
	entity, found := reader.entities[id]
	if !found {
		return nil, fmt.Errorf("entity with id %s not found", id)
	}
	return &entity, nil
}

func (reader InMemoryEntityDbReader[ENTITY]) ReadMany(_ context.Context, pageInfo PageInfo) ([]*ENTITY, error) {
	entities := make([]*ENTITY, 0, len(reader.entities))
	for _, entity := range reader.entities {
		entities = append(entities, &entity)
	}
	return entities, nil
}

type InMemoryEntityDbWriter[ENTITY interface{}] struct {
	entities map[string]ENTITY
}

func NewInMemoryEntityDbWriter[ENTITY interface{}](entities map[string]ENTITY) InMemoryEntityDbWriter[ENTITY] {
	return InMemoryEntityDbWriter[ENTITY]{entities: entities}
}

func (writer InMemoryEntityDbWriter[ENTITY]) WriteOne(_ context.Context, id string, entity ENTITY) (*ENTITY, error) {
	writer.entities[id] = entity
	return &entity, nil
}

func (writer InMemoryEntityDbWriter[ENTITY]) DeleteOne(_ context.Context, id string) (*ENTITY, error) {
	entity, found := writer.entities[id]
	if !found {
		return nil, fmt.Errorf("entity with id %s not found", id)
	}
	delete(writer.entities, id)
	return &entity, nil
}
