import { beforeEach, describe, expect, it } from "vitest";
import { authenticate, deleteUser, getUsers, saveUser } from "./userStore";

const STORAGE_KEY = "prooweb_users";

describe("userStore", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns default users on first call", () => {
    const users = getUsers();
    expect(users.length).toBeGreaterThanOrEqual(6);
    expect(users.some((u) => u.username === "admin")).toBe(true);
    expect(users.some((u) => u.username === "yuri.client")).toBe(true);
  });

  it("persists users across getUsers calls", () => {
    const users1 = getUsers();
    const users2 = getUsers();
    expect(users2).toEqual(users1);
  });

  it("saveUser adds a new non-default user", () => {
    saveUser({ username: "newuser", password: "pass123", role: "CLIENT" });
    const users = getUsers();
    expect(users.some((u) => u.username === "newuser")).toBe(true);
  });

  it("saveUser updates an existing user", () => {
    saveUser({ username: "yuri.client", password: "newpass", role: "CLIENT" });
    const users = getUsers();
    const user = users.find((u) => u.username === "yuri.client");
    expect(user.password).toBe("newpass");
  });

  it("deleteUser removes a non-default user", () => {
    saveUser({ username: "tempuser", password: "pass", role: "CLIENT" });
    deleteUser("tempuser");
    const users = getUsers();
    expect(users.some((u) => u.username === "tempuser")).toBe(false);
  });

  it("authenticate returns user data for valid credentials", () => {
    const result = authenticate("admin", "admin");
    expect(result).not.toBeNull();
    expect(result.username).toBe("admin");
    expect(result.role).toContain("ADMINISTRATOR");
  });

  it("authenticate returns null for invalid credentials", () => {
    expect(authenticate("admin", "wrongpass")).toBeNull();
    expect(authenticate("nonexistent", "pass")).toBeNull();
  });

  it("authenticate is case-sensitive", () => {
    expect(authenticate("Admin", "admin")).toBeNull();
  });
});
