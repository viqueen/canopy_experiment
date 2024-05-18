package register

import (
	corePluginV1 "_api/go-sdk/core/plugin/v1"
	coreUxpV1 "_api/go-sdk/core/uxp/v1"
	"google.golang.org/grpc"
	plugin_db "platform/core/backend/internal/plugin-db"
	plugin_service_v1 "platform/core/backend/internal/plugin-service-v1"
	uxpservicev1 "platform/core/backend/internal/uxp-service-v1"
)

func GrpcServices(server *grpc.Server) {
	pluginDb := plugin_db.NewInMemoryPluginDb()

	pluginServiceV1 := plugin_service_v1.NewPluginService(pluginDb)
	corePluginV1.RegisterPluginServiceServer(server, pluginServiceV1)

	uxpServiceV1 := uxpservicev1.NewUxpService(pluginDb)
	coreUxpV1.RegisterUxpServiceServer(server, uxpServiceV1)
}
