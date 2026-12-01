import type { components } from "@/types/openapi";
import { genSaltSync, hashSync } from "bcryptjs";
import { sha } from "bun";

const getEndpoint = (ip: string) => {
  return `http://${ip}`;
};

export const registerUser = async (
  ip: string,
  user: components["schemas"]["RegisterRequest"],
): Promise<components["schemas"]["AuthResponse"]> => {
  const res = await fetch(getEndpoint(ip) + "/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: user.email,
      password: hashSync(
        user.password,
        sha(user.email + user.password).toString(),
      ),
    }),
  });

  const body = await res.body?.json();

  if (res.status >= 300) {
    throw new Error(JSON.stringify(body));
  }

  return body as components["schemas"]["AuthResponse"];
};

export const login = async (
  ip: string,
  user: components["schemas"]["LoginRequest"],
) => {
  const res = await fetch(getEndpoint(ip) + "/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: user.email,
      password: sha(user.email + user.password).toString(),,
    }),
  });

  const body = await res.body?.json();

  if (res.status >= 300) {
    throw new Error(JSON.stringify(body));
  }

  return body as components["schemas"]["AuthResponse"];
};

export const getUserDetail = async (ip: string, token: string) => {
  const res = await fetch(getEndpoint(ip) + "/users/me", {
    method: "GET",
    headers: { Authorization: "Bearer " + token },
  });

  const body = await res.body?.json();

  if (res.status >= 300) {
    throw new Error(JSON.stringify(body));
  }

  return body as components["schemas"]["User"];
};

export const deleteUser = async (ip: string, token: string): Promise<true> => {
  const res = await fetch(getEndpoint(ip) + "/users/me", {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token },
  });

  const body = await res.body?.json();

  if (res.status >= 300) {
    throw new Error(JSON.stringify(body));
  }

  return true;
};
