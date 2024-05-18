package plugin_db

import (
	corePluginV1 "_api/go-sdk/core/plugin/v1"
	appdb "_shared/go-sdk/app-db"
)

func NewInMemoryPluginDb() appdb.EntityDb[corePluginV1.Plugin] {
	return appdb.NewInMemoryEntityDb[corePluginV1.Plugin]()
}
