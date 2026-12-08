// eslint-disable-next-line @typescript-eslint/no-explicit-any
declare const window: any;

const environment: "browser" | "node" =
  typeof window !== "undefined" && typeof window.indexedDB !== "undefined"
    ? "browser"
    : "node";

export default environment;
