package plugin_service_v1

import (
	corePluginV1 "_api/go-sdk/core/plugin/v1"
	"context"
)

func (service pluginService) CreatePlugin(ctx context.Context, request *corePluginV1.CreatePluginRequest) (*corePluginV1.CreatePluginResponse, error) {
	panic("implement me")
}
