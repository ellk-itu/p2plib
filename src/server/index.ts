import type { components } from "@/types/openapi";

function getEndpoint(ip: string) {
  return `http://${ip}`;
}

export async function registerUser(
  ip: string,
  user: components["schemas"]["RegisterRequest"],
): Promise<components["schemas"]["AuthResponse"]> {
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
}

export async function login(
  ip: string,
  user: components["schemas"]["LoginRequest"],
): Promise<components["schemas"]["AuthResponse"]> {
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
}

export async function getUserId(
  ip: string,
  token: string,
  user: components["schemas"]["UserIdRequest"],
): Promise<{ id: string }> {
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
}

export async function getUserDetail(
  ip: string,
  token: string,
): Promise<components["schemas"]["user"]> {
  const res = await fetch(getEndpoint(ip) + "/users/me", {
    method: "GET",
    headers: { Authorization: "Bearer " + token },
  });

  const body = await res.json();

  if (res.status >= 300) {
    throw new Error(JSON.stringify(body));
  }

  return body as components["schemas"]["User"];
}

export async function updateUserDetail(
  ip: string,
  token: string,
  fields: components["schemas"]["UserPatchRequest"],
): Promise<true> {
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
}

export async function deleteUser(ip: string, token: string): Promise<true> {
  const res = await fetch(getEndpoint(ip) + "/users/me", {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token },
  });

  const body = await res.body?.json();

  if (res.status >= 300) {
    throw new Error(JSON.stringify(body));
  }

  return true;
}
