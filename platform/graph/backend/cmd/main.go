package main

import (
	corePluginV1 "_api/go-sdk/core/plugin/v1"
	"context"
	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials/insecure"
	"log"
	"platform/graph/backend/export"
)

func main() {
	connection, err := grpc.Dial("localhost:50051", grpc.WithTransportCredentials(insecure.NewCredentials()))
	if err != nil {
		log.Fatalf("failed to connect to server: %v", err)
	}

	pluginServiceClient := corePluginV1.NewPluginServiceClient(connection)
	plugin := export.Plugin()

	response, err := pluginServiceClient.CreatePlugin(context.Background(), &corePluginV1.CreatePluginRequest{
		Plugin: plugin,
	})
	if err != nil {
		log.Fatalf("failed to create plugin: %v", err)
	} else {
		log.Printf("plugin created successfully: %v", response)
	}
}
