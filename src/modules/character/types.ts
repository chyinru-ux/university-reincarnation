export type FamilyBackground = {
  label: string;
  description: string;
  resources: number;
  pressure: number;
};

export type CharacterCard = {
  id: string;
  name: string;
  region: string;
  family: FamilyBackground;
  highSchool: string;
  highSchoolDataStatus: "preview" | "pending" | "verified";
  rankPercentile: number;
  potential: number;
  strengths: string[];
  weakness: string;
  narrative: string;
};
