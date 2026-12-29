import { describe, expect, it } from "vitest";
import { canStartSpecialRoute, specialRoutes } from "./special-routes";

describe("special routes", () => {
  it("requires academic readiness before transfer", () => {
    const transfer = specialRoutes.find((route) => route.id === "transfer");
    expect(transfer).toBeDefined();
    expect(canStartSpecialRoute(transfer!, { academic: 40, social: 50, experience: 30, wealth: 50, stress: 30 })).toBe(false);
    expect(canStartSpecialRoute(transfer!, { academic: 50, social: 50, experience: 30, wealth: 50, stress: 30 })).toBe(true);
  });

  it("opens leave route when pressure is too high", () => {
    const leave = specialRoutes.find((route) => route.id === "leave");
    expect(canStartSpecialRoute(leave!, { academic: 50, social: 40, experience: 20, wealth: 40, stress: 80 })).toBe(true);
  });
});
