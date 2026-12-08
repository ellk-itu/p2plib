import {
  deleteUser,
  getUserDetail,
  getUserId,
  login,
  registerUser,
  updateUserDetail,
} from ".";
import { randomUUIDv7 } from "bun";
import { expect, test } from "bun:test";
import { config } from "dotenv";

config({ path: "test.env" });

test("Server Interoperability", async () => {
  const user = {
    email: randomUUIDv7() + "@api.com",
    username: "hello",
    password: "password",
  };

  const ip = process.env.SERVER_IP;

  if (!ip) {
    throw new Error("Set enviroment variable SERVER_IP");
  }

  const newUser = await registerUser(ip, user);

  // User Created and token
  expect(newUser.accessToken).toBeString();
  expect(newUser.user.email).toMatch(user.email);

  // Can't create the same user twice
  expect(registerUser(ip, user)).rejects.toThrowError();

  const loginUser = await login(ip, user);

  expect(loginUser.accessToken).toBeString();
  expect(loginUser.user.email).toMatch(user.email);
  expect(loginUser.user.id).toMatch(newUser.user.id);

  // Get user information
  const me = await getUserDetail(ip, loginUser.accessToken);

  expect(me).toMatchObject(loginUser.user);
  expect(
    (
      await getUserId(ip, loginUser.accessToken, {
        username: loginUser.user.username,
      })
    ).id,
  ).toBe(loginUser.user.id);
  expect(
    await updateUserDetail(ip, loginUser.accessToken, { username: "hello2" }),
  );

  const meNew = await getUserDetail(ip, loginUser.accessToken);

  expect(meNew.username).toBe("hello2");

  // Able to delete user again
  expect(deleteUser(ip, loginUser.accessToken)).resolves.toBe(true);

  // Cant login with deleted user
  expect(login(ip, user)).rejects.toThrowError();
});
