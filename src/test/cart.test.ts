import { describe, expect, it } from "vitest";
import { cartTotal, orderMessage } from "@/lib/cart";

describe("cart prices", () => {
  it("uses the supplied USD prices for all four product formats", () => {
    expect(
      cartTotal({
        "saucisse-400g": 2,
        "saucisse-1kg": 1,
        "fromage-250g": 1,
        "fromage-boule": 1,
      }),
    ).toBe(42);
  });

  it("formats the WhatsApp order in dollars", () => {
    const message = orderMessage({ "saucisse-400g": 1, "fromage-boule": 1 });
    expect(message).toContain("5 $");
    expect(message).toContain("15 $");
    expect(message).toContain("Total : 20 $");
  });
});
