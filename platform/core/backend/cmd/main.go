package main

import (
	appserver "_shared/go-sdk/app-server"
	grpczap "github.com/grpc-ecosystem/go-grpc-middleware/logging/zap"
	"go.uber.org/zap"
	"google.golang.org/grpc"
	"os"
	"os/signal"
	"platform/core/backend/register"
	"syscall"
)

func main() {
	zapLogger, _ := zap.NewDevelopment()
	defer zapLogger.Sync()

	server := appserver.NewGrpcAppServer(appserver.GrpcAppServerConfig{
		Address: 50051,
		Name:    "platform-core",
		UnaryInterceptors: []grpc.UnaryServerInterceptor{
			grpczap.UnaryServerInterceptor(zapLogger),
		},
		StreamInterceptors: []grpc.StreamServerInterceptor{
			grpczap.StreamServerInterceptor(zapLogger),
		},
	})

	sigs := make(chan os.Signal, 1)
	signal.Notify(sigs, syscall.SIGTERM)

	go func() {
		<-sigs
		err := server.Close()
		if err != nil {
			panic(err)
		}
	}()

	err := server.Start(register.GrpcServices)
	if err != nil {
		panic(err)
	}
}
