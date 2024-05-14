package plugin_service_v1

import corePluginV1 "_api/go-sdk/core/plugin/v1"

type pluginService struct {
	corePluginV1.UnimplementedPluginServiceServer
}

func NewPluginService() corePluginV1.PluginServiceServer {
	return &pluginService{}
}
