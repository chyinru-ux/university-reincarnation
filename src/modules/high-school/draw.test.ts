import { describe, expect, it } from "vitest";
import { drawHighSchool, HighSchoolDataError } from "./draw";
import type { HighSchool } from "./types";

const schools: HighSchool[] = [
  { id: "small", name: "開發測試高中 A", city: "測試市", graduateCount: 10, dataYear: 0, dataStatus: "verified", isActive: true },
  { id: "large", name: "開發測試高中 B", city: "測試市", graduateCount: 90, dataYear: 0, dataStatus: "verified", isActive: true },
];

describe("drawHighSchool", () => {
  it("uses graduate-count cumulative weights", () => {
    expect(drawHighSchool(schools, () => 0.05).id).toBe("small");
    expect(drawHighSchool(schools, () => 0.95).id).toBe("large");
  });

  it("excludes unverified schools", () => {
    expect(() => drawHighSchool([{ ...schools[0], dataStatus: "pending" }], () => 0.5)).toThrow(HighSchoolDataError);
  });
});
