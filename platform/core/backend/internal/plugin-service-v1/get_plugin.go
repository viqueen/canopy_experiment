package plugin_service_v1

import (
	corePluginV1 "_api/go-sdk/core/plugin/v1"
	"context"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

func (service pluginService) GetPlugin(ctx context.Context, request *corePluginV1.GetPluginRequest) (*corePluginV1.GetPluginResponse, error) {
	plugin, err := service.pluginDb.Reader().ReadOne(ctx, request.GetId())
	if err != nil {
		return nil, status.Errorf(codes.Internal, "failed to read plugin: %v", err)
	}
	return &corePluginV1.GetPluginResponse{Plugin: plugin}, nil
}
