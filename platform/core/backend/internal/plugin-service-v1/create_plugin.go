package plugin_service_v1

import (
	corePluginV1 "_api/go-sdk/core/plugin/v1"
	"context"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

func (service pluginService) CreatePlugin(ctx context.Context, request *corePluginV1.CreatePluginRequest) (*corePluginV1.CreatePluginResponse, error) {
	plugin, err := service.pluginDb.Writer().WriteOne(ctx, request.GetPlugin().GetId(), *request.GetPlugin())
	if err != nil {
		return nil, status.Errorf(codes.Internal, "failed to create plugin: %v", err)
	}
	return &corePluginV1.CreatePluginResponse{Plugin: plugin}, nil
}
