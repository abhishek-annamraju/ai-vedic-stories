import { describe, expect, it } from "vitest";
import { adminToken, passkeyMatches, tokenMatches } from "./admin-auth";

describe("admin passkey", () => {
  it("opens only with the configured passkey — any length — and never when none is set", () => {
    expect(passkeyMatches("grandpa-secret-1", "grandpa-secret-1")).toBe(true);
    expect(passkeyMatches("grandpa-secret-2", "grandpa-secret-1")).toBe(false);
    expect(passkeyMatches("1234", "1234")).toBe(true);
    expect(passkeyMatches("x", "x")).toBe(true);
    expect(passkeyMatches("1234", "1234\n")).toBe(true); // a stray newline pasted into the dashboard
    expect(passkeyMatches("", undefined)).toBe(false);
    expect(passkeyMatches("", "   ")).toBe(false);
  });

  it("gives a cookie that proves the passkey without containing it, and stops working when the passkey changes", () => {
    const token = adminToken("grandpa-secret-1");
    expect(token).not.toContain("grandpa");
    expect(tokenMatches(token, "grandpa-secret-1")).toBe(true);
    expect(tokenMatches(token, "grandpa-secret-2")).toBe(false);
    expect(tokenMatches(undefined, "grandpa-secret-1")).toBe(false);
    expect(tokenMatches("x", "grandpa-secret-1")).toBe(false);
  });
});
