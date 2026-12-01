import { Peer } from "peerjs";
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
  };

  const createPeer = (user: components["schemas"]["User"], token: string) => {
    return new Peer(user.id, {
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
