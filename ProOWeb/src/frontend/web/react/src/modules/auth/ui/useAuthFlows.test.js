import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockLoginResult = { accessToken: "jwt-token", refreshToken: "refresh-token" };
const mockOidcResult = { status: "AUTHENTICATED", accessToken: "external-jwt" };

vi.mock("../infrastructure/adapter/out/http/HttpAuthFlowsAdapter", () => ({
  createHttpAuthFlowsAdapter: vi.fn(() => ({
    login: vi.fn().mockResolvedValue(mockLoginResult),
    registerAccount: vi.fn().mockResolvedValue({ status: "ACCOUNT_CREATED" }),
    activateAccount: vi.fn().mockResolvedValue({ status: "ACTIVATED" }),
    requestPasswordReset: vi.fn().mockResolvedValue({ status: "RESET_SENT" }),
    confirmPasswordReset: vi.fn().mockResolvedValue({ status: "RESET_CONFIRMED" }),
    setupOtpMfa: vi.fn().mockResolvedValue({ status: "OTP_SETUP" }),
    setupTotpMfa: vi.fn().mockResolvedValue({ status: "TOTP_SETUP" }),
    externalOidcLogin: vi.fn().mockResolvedValue(mockOidcResult),
  })),
}));

describe("useAuthFlows", () => {
  it("login calls adapter and returns result", async () => {
    const mod = await import("./useAuthFlows");
    const { result } = renderHook(() => mod.useAuthFlows());

    let loginResult;
    await act(async () => {
      loginResult = await result.current.login({ username: "admin", password: "admin" });
    });

    expect(loginResult).toEqual(mockLoginResult);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("externalOidcLogin calls adapter", async () => {
    const mod = await import("./useAuthFlows");
    const { result } = renderHook(() => mod.useAuthFlows());

    let oidcResult;
    await act(async () => {
      oidcResult = await result.current.externalOidcLogin({ providerId: "google", idToken: "token123" });
    });

    expect(oidcResult).toEqual(mockOidcResult);
    expect(result.current.loading).toBe(false);
  });
});
