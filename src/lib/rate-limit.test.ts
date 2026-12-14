import { describe, expect, it } from "vitest";
import { isRateLimited } from "./rate-limit";

describe("isRateLimited", () => {
  it("allows requests under the limit", () => {
    const key = "test-ip-under-limit";
    for (let i = 0; i < 5; i++) {
      expect(isRateLimited(key)).toBe(false);
    }
  });

  it("blocks requests once the limit is exceeded", () => {
    const key = "test-ip-over-limit";
    for (let i = 0; i < 5; i++) {
      isRateLimited(key);
    }
    expect(isRateLimited(key)).toBe(true);
  });

  it("tracks separate keys independently", () => {
    for (let i = 0; i < 5; i++) {
      isRateLimited("key-a");
    }
    expect(isRateLimited("key-a")).toBe(true);
    expect(isRateLimited("key-b")).toBe(false);
  });
});
