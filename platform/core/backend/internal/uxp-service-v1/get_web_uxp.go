package uxp_service_v1

import (
	coreUxpV1 "_api/go-sdk/core/uxp/v1"
	coreUxpV1Web "_api/go-sdk/core/uxp/v1/web"

	"context"
)

func (u uxpService) GetWebUxp(_ context.Context, _ *coreUxpV1.GetWebUxpRequest) (*coreUxpV1.GetWebUxpResponse, error) {
	return &coreUxpV1.GetWebUxpResponse{
		WebUxp: &coreUxpV1Web.WebUxp{
			TopNavigation: &coreUxpV1Web.TopNavigation{
				Title: "@canopy/platform",
			},
			SideNavigation: &coreUxpV1Web.SideNavigation{
				Sections: []*coreUxpV1Web.SideNavigationSection{
					{
						Key: "platform.core.sidenav.primary",
						Items: []*coreUxpV1Web.SideNavigationItem{
							{Key: "platform.core.settings", Title: "Settings"},
						},
					},
				},
			},
		},
	}, nil
}
