export type HighSchool = {
  id: string;
  name: string;
  city: string;
  graduateCount: number;
  dataYear: number;
  sourceUrl?: string;
  dataStatus: "pending" | "collected" | "verified" | "outdated" | "missing";
  isActive: boolean;
};
