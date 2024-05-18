package plugin_service_v1

import (
	corePluginV1 "_api/go-sdk/core/plugin/v1"
	app_db "_shared/go-sdk/app-db"
	"context"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

func (service pluginService) ListPlugins(ctx context.Context, request *corePluginV1.ListPluginsRequest) (*corePluginV1.ListPluginsResponse, error) {
	plugins, err := service.pluginDb.Reader().ReadMany(ctx, app_db.PageInfo{Offset: 0, Limit: 20})
	if err != nil {
		return nil, status.Errorf(codes.Internal, "failed to list plugins: %v", err)
	}
	return &corePluginV1.ListPluginsResponse{Plugins: plugins}, nil
}
