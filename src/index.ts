import Peer from "peerjs";
import { getConfig, type Config } from "./config";
import * as user from "./user";

export default (options: Config) => {
  const config = getConfig(options);

  const peer = new Peer(config);

  return { ...user, peer };
};
