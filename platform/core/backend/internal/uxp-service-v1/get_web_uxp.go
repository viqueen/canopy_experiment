package uxp_service_v1

import (
	coreUxpV1 "_api/go-sdk/core/uxp/v1"
	coreUxpV1Web "_api/go-sdk/core/uxp/v1/web"
	appdb "_shared/go-sdk/app-db"

	"context"
)

func (service uxpService) GetWebUxp(ctx context.Context, _ *coreUxpV1.GetWebUxpRequest) (*coreUxpV1.GetWebUxpResponse, error) {
	plugins, err := service.pluginDb.Reader().ReadMany(ctx, appdb.PageInfo{})
	if err != nil {
		return nil, err
	}

	var sideNavItems []*coreUxpV1Web.SideNavigationItem
	for _, plugin := range plugins {
		for _, webItem := range plugin.GetWebItems() {
			sideNavItem := webItem.GetSideNavigationItem()
			if sideNavItem != nil {
				sideNavItems = append(sideNavItems, sideNavItem)
			}
		}
	}

	return &coreUxpV1.GetWebUxpResponse{
		WebUxp: &coreUxpV1Web.WebUxp{
			TopNavigation: &coreUxpV1Web.TopNavigation{
				Title: "@canopy/platform",
			},
			SideNavigation: &coreUxpV1Web.SideNavigation{
				Sections: []*coreUxpV1Web.SideNavigationSection{
					{
						Key:   "platform.core.sidenav.primary",
						Items: sideNavItems,
					},
				},
			},
		},
	}, nil
}
