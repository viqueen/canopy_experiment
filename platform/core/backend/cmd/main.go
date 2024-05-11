package main

import (
	"fmt"
	"google.golang.org/grpc"
	"log"
	"net"
	"os"
	"os/signal"
	"platform/core/backend/register"
	"syscall"
)

func main() {
	server := grpc.NewServer(
		grpc.ChainUnaryInterceptor(),
		grpc.ChainStreamInterceptor(),
	)

	sigs := make(chan os.Signal, 1)
	signal.Notify(sigs, syscall.SIGTERM)

	go func() {
		<-sigs
		server.GracefulStop()
	}()

	address := 50051
	listener, err := net.Listen("tcp", fmt.Sprintf(":%d", address))
	if err != nil {
		panic(err)
	}

	register.GrpcServices(server)

	log.Printf("platform-core grpc server running on port %d", address)
	if serveErr := server.Serve(listener); serveErr != nil {
		panic(serveErr)
	}
}
