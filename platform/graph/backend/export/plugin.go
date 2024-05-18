package export

import (
	corePluginV1 "_api/go-sdk/core/plugin/v1"
	corePluginV1Web "_api/go-sdk/core/plugin/v1/web"
	coreUxpV1Web "_api/go-sdk/core/uxp/v1/web"
	muiV1Display "_api/go-sdk/mui/v1/display"
	"fmt"
)

func Plugin() *corePluginV1.Plugin {
	pluginId := "canopy.platform.graph"
	return &corePluginV1.Plugin{
		Id:  pluginId,
		Key: "graph",
		WebItems: []*corePluginV1Web.WebItem{
			{
				Key: fmt.Sprintf("%s.sidenav", pluginId),
				Item: &corePluginV1Web.WebItem_SideNavigationItem{
					SideNavigationItem: &coreUxpV1Web.SideNavigationItem{
						Key:   fmt.Sprintf("%s/main", pluginId),
						Title: "Graph",
						Icon: &muiV1Display.Icon{
							Type: muiV1Display.IconType_ICON_TYPE_WORKSPACES,
						},
					},
				},
			},
		},
	}
}
