import type { PeerOptions } from "peerjs";
import z from "zod";

const configSchema = z.object({
  host: z.string(),
  port: z.number(),
  pingInterval: z.number().optional(),
  path: z.string(),
  secure: z.boolean(),
  debug: z.number().min(0).max(3).optional(),
  config: z.object(),
  headers: z.record(z.string(), z.string()).optional(),
});

export interface Config extends PeerOptions {
  key?: never;
}

const defaultPeerConfig: PeerOptions = {
  host: "93.93.205.203",
  port: 80,
  path: "/",
  secure: false,

  config: {
    iceServers: [
      { urls: "stun:93.93.205.203:3478" },
      {
        urls: [
          "turn:93.93.205.2033478?transport=udp",
          "turn:93.93.205.2033478?transport=tcp",
        ],
        username: "root",
        credential: "password",
      },
    ],
  },
};

export const getConfig = (config: Config) =>
  configSchema.parse(Object.assign({} as Config, defaultPeerConfig, config));
