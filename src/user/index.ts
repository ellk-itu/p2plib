import type { components } from "@/types/openapi";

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
    body: JSON.stringify(user),
  });

  const body = await res.json();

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
    body: JSON.stringify(user),
  });

  const body = await res.json();

  if (res.status >= 300) {
    throw new Error(JSON.stringify(body));
  }

  return body as components["schemas"]["AuthResponse"];
};

export const getUserId = async (
  ip: string,
  token: string,
  user: components["schemas"]["UserIdRequest"],
) => {
  const res = await fetch(getEndpoint(ip) + "/users/id", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(user),
  });

  const body = await res.json();

  if (res.status >= 300) {
    throw new Error(JSON.stringify(body));
  }

  return body as { id: string };
};

export const getUserDetail = async (ip: string, token: string) => {
  const res = await fetch(getEndpoint(ip) + "/users/me", {
    method: "GET",
    headers: { Authorization: "Bearer " + token },
  });

  const body = await res.json();

  if (res.status >= 300) {
    throw new Error(JSON.stringify(body));
  }

  return body as components["schemas"]["User"];
};

export const updateUserDetail = async (
  ip: string,
  token: string,
  fields: components["schemas"]["UserPatchRequest"],
) => {
  const res = await fetch(getEndpoint(ip) + "/users/me", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(fields),
  });

  if (res.status >= 300) {
    throw new Error(JSON.stringify(res.body?.json()));
  }

  return true;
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
