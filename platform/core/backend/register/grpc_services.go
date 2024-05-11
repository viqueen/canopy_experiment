package register

import (
	coreUxpV1 "_api/go-sdk/core/uxp/v1"
	"google.golang.org/grpc"
	uxpservicev1 "platform/core/backend/internal/uxp-service-v1"
)

func GrpcServices(server *grpc.Server) {
	uxpServiceV1 := uxpservicev1.NewUxpService()
	coreUxpV1.RegisterUxpServiceServer(server, uxpServiceV1)
}
