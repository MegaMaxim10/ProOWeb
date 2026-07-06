import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AuthProvider, useAuth } from "./AuthContext";

function TestConsumer() {
  const auth = useAuth();
  return (
    <div>
      <div data-testid="isAuthenticated">{String(auth.isAuthenticated)}</div>
      <div data-testid="actor">{auth.actor}</div>
      <div data-testid="roleCodes">{auth.roleCodes}</div>
      <button data-testid="loginBtn" onClick={() => auth.login({ actor: "testuser", roles: "ADMIN" })}>Login</button>
      <button data-testid="logoutBtn" onClick={() => auth.logout()}>Logout</button>
    </div>
  );
}

describe("AuthContext", () => {
  it("provides initial unauthenticated state", () => {
    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );
    expect(screen.getByTestId("isAuthenticated").textContent).toBe("false");
    expect(screen.getByTestId("actor").textContent).toBe("");
  });

  it("login sets actor and roleCodes and isAuthenticated", async () => {
    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );
    fireEvent.click(screen.getByTestId("loginBtn"));
    expect(screen.getByTestId("isAuthenticated").textContent).toBe("true");
    expect(screen.getByTestId("actor").textContent).toBe("testuser");
    expect(screen.getByTestId("roleCodes").textContent).toBe("ADMIN");
  });

  it("logout resets state", async () => {
    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );
    fireEvent.click(screen.getByTestId("loginBtn"));
    fireEvent.click(screen.getByTestId("logoutBtn"));
    expect(screen.getByTestId("isAuthenticated").textContent).toBe("false");
    expect(screen.getByTestId("actor").textContent).toBe("");
    expect(screen.getByTestId("roleCodes").textContent).toBe("");
  });

  it("useAuth throws outside AuthProvider", () => {
    expect(() => render(<TestConsumer />)).toThrow("useAuth must be used within an AuthProvider");
  });
});
