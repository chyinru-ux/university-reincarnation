import type { HighSchool } from "./types";

export class HighSchoolDataError extends Error {}

export function drawHighSchool(schools: HighSchool[], random = Math.random): HighSchool {
  const eligible = schools.filter(
    (school) => school.isActive && school.dataStatus === "verified" && school.graduateCount > 0,
  );

  if (eligible.length === 0) {
    throw new HighSchoolDataError("沒有可抽選的已驗證高中資料。");
  }

  const totalWeight = eligible.reduce((sum, school) => sum + school.graduateCount, 0);
  let cursor = random() * totalWeight;

  for (const school of eligible) {
    cursor -= school.graduateCount;
    if (cursor < 0) return school;
  }

  return eligible[eligible.length - 1];
}
