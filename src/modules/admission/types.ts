import type { CharacterCard } from "@/modules/character";

export type AdmissionOption = {
  id: string;
  universityName: string;
  departmentName: string;
  channel: string;
  category: "穩健" | "匹配" | "挑戰" | "意外";
  fitScore: number;
  difficulty: number;
  description: string;
  dataStatus: "preview" | "pending" | "collected" | "verified";
};

export type AdmissionSelection = {
  character: CharacterCard;
  options: AdmissionOption[];
  selectedOptionId?: string;
};
