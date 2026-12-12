import { describe, expect, it } from "vitest";
import { cartTotal } from "@/lib/cart";

describe("cart prices", () => {
  it("saucisses fumées cost 25 000 FC each", () => {
    expect(cartTotal({ "saucisses-fumees": 2 })).toBe(50000);
  });
  it("fromage boule costs 31 000 FC each", () => {
    expect(cartTotal({ "fromage-boule": 1, "saucisses-fumees": 1 })).toBe(56000);
  });
});
