/* eslint-disable */
import { Metadata } from "@grpc/grpc-js";
import { GrpcMethod, GrpcStreamMethod } from "@nestjs/microservices";
import { Observable } from "rxjs";
import { PingPongRequest, PingPongResponse } from "../base/ping-pong/base";

export const protobufPackage = "ping_pong";

export const PING_PONG_PACKAGE_NAME = "ping_pong";

export interface PingPongServiceClient {
  pingPong(request: PingPongRequest, metadata?: Metadata): Observable<PingPongResponse>;
}

export interface PingPongServiceController {
  pingPong(
    request: PingPongRequest,
    metadata?: Metadata,
  ): Promise<PingPongResponse> | Observable<PingPongResponse> | PingPongResponse;
}

export function PingPongServiceControllerMethods() {
  return function (constructor: Function) {
    const grpcMethods: string[] = ["pingPong"];
    for (const method of grpcMethods) {
      const descriptor: any = Reflect.getOwnPropertyDescriptor(constructor.prototype, method);
      GrpcMethod("PingPongService", method)(constructor.prototype[method], method, descriptor);
    }
    const grpcStreamMethods: string[] = [];
    for (const method of grpcStreamMethods) {
      const descriptor: any = Reflect.getOwnPropertyDescriptor(constructor.prototype, method);
      GrpcStreamMethod("PingPongService", method)(constructor.prototype[method], method, descriptor);
    }
  };
}

export const PING_PONG_SERVICE_NAME = "PingPongService";
