package uxp_service_v1

import (
	coreUxpV1 "_api/go-sdk/core/uxp/v1"
	"context"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

func (service uxpService) GetMobileUxp(_ context.Context, _ *coreUxpV1.GetMobileUxpRequest) (*coreUxpV1.GetMobileUxpResponse, error) {
	return nil, status.Errorf(codes.Unimplemented, "method GetMobileUxp not implemented")
}
