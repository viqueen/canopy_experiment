package uxp_service_v1

import (
	"_api/go-sdk/core/uxp/v1"
)

type uxpService struct {
	coreUxpV1.UnimplementedUxpServiceServer
}

func NewUxpService() coreUxpV1.UxpServiceServer {
	return uxpService{}
}
