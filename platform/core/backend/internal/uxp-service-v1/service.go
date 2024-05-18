package uxp_service_v1

import (
	corePluginV1 "_api/go-sdk/core/plugin/v1"
	"_api/go-sdk/core/uxp/v1"
	appdb "_shared/go-sdk/app-db"
)

type uxpService struct {
	coreUxpV1.UnimplementedUxpServiceServer
	pluginDb appdb.EntityDb[corePluginV1.Plugin]
}

func NewUxpService(pluginDb appdb.EntityDb[corePluginV1.Plugin]) coreUxpV1.UxpServiceServer {
	return uxpService{
		pluginDb: pluginDb,
	}
}
