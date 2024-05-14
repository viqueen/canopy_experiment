package app_data_store

import "fmt"

type InMemoryEntityStore[ENTITY interface{}] struct {
	reader EntityReader[ENTITY]
	writer EntityWriter[ENTITY]
}

func (store InMemoryEntityStore[ENTITY]) Reader() EntityReader[ENTITY] {
	return store.reader
}

func (store InMemoryEntityStore[ENTITY]) Writer() EntityWriter[ENTITY] {
	return store.writer
}

func NewInMemoryEntityStore[ENTITY interface{}]() InMemoryEntityStore[ENTITY] {
	entities := make(map[string]ENTITY)
	return InMemoryEntityStore[ENTITY]{
		reader: NewInMemoryEntityReader[ENTITY](entities),
		writer: NewInMemoryEntityWriter[ENTITY](entities),
	}
}

type InMemoryEntityReader[ENTITY interface{}] struct {
	entities map[string]ENTITY
}

func NewInMemoryEntityReader[ENTITY interface{}](entities map[string]ENTITY) InMemoryEntityReader[ENTITY] {
	return InMemoryEntityReader[ENTITY]{entities: entities}
}

func (reader InMemoryEntityReader[ENTITY]) ReadOne(id string) (*ENTITY, error) {
	entity, found := reader.entities[id]
	if !found {
		return nil, fmt.Errorf("entity with id %s not found", id)
	}
	return &entity, nil
}

func (reader InMemoryEntityReader[ENTITY]) ReadMany(pageInfo PageInfo) ([]*ENTITY, error) {
	entities := make([]*ENTITY, 0, len(reader.entities))
	for _, entity := range reader.entities {
		entities = append(entities, &entity)
	}
	return entities, nil
}

type InMemoryEntityWriter[ENTITY interface{}] struct {
	entities map[string]ENTITY
}

func NewInMemoryEntityWriter[ENTITY interface{}](entities map[string]ENTITY) InMemoryEntityWriter[ENTITY] {
	return InMemoryEntityWriter[ENTITY]{entities: entities}
}

func (writer InMemoryEntityWriter[ENTITY]) WriteOne(id string, entity ENTITY) (*ENTITY, error) {
	writer.entities[id] = entity
	return &entity, nil
}

func (writer InMemoryEntityWriter[ENTITY]) DeleteOne(id string) (*ENTITY, error) {
	entity, found := writer.entities[id]
	if !found {
		return nil, fmt.Errorf("entity with id %s not found", id)
	}
	delete(writer.entities, id)
	return &entity, nil
}
