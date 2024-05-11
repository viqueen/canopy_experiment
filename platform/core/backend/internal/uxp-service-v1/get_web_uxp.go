package uxp_service_v1

import (
	coreUxpV1 "_api/go-sdk/core/uxp/v1"
	"context"
)

func (u uxpService) GetWebUxp(_ context.Context, _ *coreUxpV1.GetWebUxpRequest) (*coreUxpV1.GetWebUxpResponse, error) {
	return &coreUxpV1.GetWebUxpResponse{
		WebUxp: &coreUxpV1.WebUxp{
			TopNavigation: &coreUxpV1.WebTopNavigation{
				Title: "@canopy/platform",
			},
			SideNavigation: &coreUxpV1.WebSideNavigation{
				Sections: []*coreUxpV1.WebSideNavigationSection{
					{
						Key: "platform.core.sidenav.primary",
						Items: []*coreUxpV1.WebSideNavigationItem{
							{Key: "platform.core.settings", Title: "Settings"},
						},
					},
				},
			},
		},
	}, nil
}
