import {
  Peer as LibPeer,
  type DataConnection as LibDataConnection,
} from "peerjs";
import { getConfig, type Config } from "./config";
import * as userFunctions from "./user";
import type { components } from "./types/openapi";

export default (options: Config) => {
  const config = getConfig(options);

  const userFunctionsWithIp = {
    login: (user: components["schemas"]["LoginRequest"]) =>
      userFunctions.login(config.host, user),
    register: (user: components["schemas"]["RegisterRequest"]) =>
      userFunctions.registerUser(config.host, user),
    getUserDetail: (token: string) =>
      userFunctions.getUserDetail(config.host, token),
    deleteUser: (token: string) => userFunctions.deleteUser(config.host, token),
    getUserId: (token: string, user: components["schemas"]["UserIdRequest"]) =>
      userFunctions.getUserId(config.host, token, user),
    updateUserDetail: (
      token: string,
      fields: components["schemas"]["UserPatchRequest"],
    ) => userFunctions.updateUserDetail(config.host, token, fields),
  };

  const createPeer = (user: components["schemas"]["User"], token: string) => {
    return new LibPeer(user.id, {
      ...config,
      headers: { Authorization: "Bearer " + token },
    });
  };

  return { ...userFunctionsWithIp, createPeer };
};

export type RegisterRequest = components["schemas"]["RegisterRequest"];
export type LoginRequest = components["schemas"]["LoginRequest"];
export type AuthResponse = components["schemas"]["AuthResponse"];
export type User = components["schemas"]["User"];
export type Peer = LibPeer;
export type DataConnection = LibDataConnection;
