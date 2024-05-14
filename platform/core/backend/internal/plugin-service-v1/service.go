package plugin_service_v1

import (
	corePluginV1 "_api/go-sdk/core/plugin/v1"
	appdb "_shared/go-sdk/app-db"
	plugindb "platform/core/backend/internal/plugin-db"
)

type pluginService struct {
	corePluginV1.UnimplementedPluginServiceServer
	pluginDb appdb.EntityDb[corePluginV1.Plugin]
}

func NewPluginService() corePluginV1.PluginServiceServer {
	return &pluginService{
		pluginDb: plugindb.NewInMemoryPluginDb(),
	}
}
