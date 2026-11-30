import { Peer } from "peerjs";
import { getConfig, type Config } from "./config";
import * as userFunctions from "./user";
import type { components } from "./types/openapi";

export default (options: Config) => {
  const config = getConfig(options);

  const peer = new Peer(config);

  const userFunctionsWithIp = {
    login: (user: components["schemas"]["LoginRequest"]) =>
      userFunctions.login(config.host, user),
    register: (user: components["schemas"]["RegisterRequest"]) =>
      userFunctions.registerUser(config.host, user),
    getUserDetail: (token: string) =>
      userFunctions.getUserDetail(config.host, token),
    deleteUser: (token: string) => userFunctions.deleteUser(config.host, token),
  };

  return { ...userFunctionsWithIp, peer };
};

export type RegisterRequest = components["schemas"]["RegisterRequest"];
export type LoginRequest = components["schemas"]["LoginRequest"];
export type AuthResponse = components["schemas"]["AuthResponse"];
export type User = components["schemas"]["User"];
