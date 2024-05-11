package app_server

import (
	"fmt"
	"io"
	"log"
	"net"
)
import "google.golang.org/grpc"

type GrpcAppServer interface {
	Start(func(server *grpc.Server)) error
	io.Closer
}

type GrpcAppServerConfig struct {
	Address            int32
	Name               string
	UnaryInterceptors  []grpc.UnaryServerInterceptor
	StreamInterceptors []grpc.StreamServerInterceptor
}

type grpcAppServer struct {
	name    string
	server  *grpc.Server
	address int32
}

func NewGrpcAppServer(config GrpcAppServerConfig) GrpcAppServer {
	server := grpc.NewServer(
		grpc.ChainUnaryInterceptor(config.UnaryInterceptors...),
		grpc.ChainStreamInterceptor(config.StreamInterceptors...),
	)
	return &grpcAppServer{
		server:  server,
		address: config.Address,
		name:    config.Name,
	}
}

func (g grpcAppServer) Start(register func(server *grpc.Server)) error {
	listener, err := net.Listen("tcp", fmt.Sprintf(":%d", g.address))
	if err != nil {
		return err
	}
	register(g.server)
	log.Printf("%s grpc server running on port %d", g.name, g.address)
	if serveErr := g.server.Serve(listener); serveErr != nil {
		return serveErr
	}
	return nil
}

func (g grpcAppServer) Close() error {
	g.server.GracefulStop()
	return nil
}
