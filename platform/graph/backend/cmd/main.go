package main

import (
	corePluginV1 "_api/go-sdk/core/plugin/v1"
	appserver "_shared/go-sdk/app-server"
	"context"
	grpczap "github.com/grpc-ecosystem/go-grpc-middleware/logging/zap"
	"go.uber.org/zap"
	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials/insecure"
	"log"
	"os"
	"os/signal"
	"platform/core/backend/register"
	"platform/graph/backend/export"
	"syscall"
)

func main() {
	err := registerPlugin()
	if err != nil {
		log.Fatal(err)
		return
	}
	startServer()
}

func registerPlugin() error {
	connection, err := grpc.NewClient("localhost:50051", grpc.WithTransportCredentials(insecure.NewCredentials()))
	if err != nil {
		return err
	}

	pluginServiceClient := corePluginV1.NewPluginServiceClient(connection)
	plugin := export.Plugin()

	response, err := pluginServiceClient.CreatePlugin(context.Background(), &corePluginV1.CreatePluginRequest{
		Plugin: plugin,
	})
	if err != nil {
		return err
	}
	log.Printf("plugin created successfully: %v", response)
	return nil
}

func startServer() {
	zapLogger, _ := zap.NewDevelopment()
	defer zapLogger.Sync()

	server := appserver.NewGrpcAppServer(appserver.GrpcAppServerConfig{
		Address: 50061,
		Name:    "platform-graph",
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
