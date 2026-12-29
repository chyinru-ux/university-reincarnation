import type { CharacterCard } from "@/modules/character";
import type { AdmissionOption } from "./types";

export function generateAdmissionOptions(character: CharacterCard): AdmissionOption[] {
  const baseline = Math.max(25, Math.min(92, 100 - character.rankPercentile + Math.round(character.potential * 0.2)));
  return [
    { id: "steady-preview", universityName: "候選大學 A（資料匯入後顯示）", departmentName: "適性科系 A", channel: "個人申請 · 預覽", category: "穩健", fitScore: Math.max(40, baseline - 8), difficulty: 2, description: "較穩定的選擇，保留更多時間探索大學生活。", dataStatus: "pending" },
    { id: "match-preview", universityName: "候選大學 B（資料匯入後顯示）", departmentName: "適性科系 B", channel: "繁星推薦 · 預覽", category: "匹配", fitScore: Math.min(96, baseline + 4), difficulty: 3, description: "能力與興趣較平衡，適合穩定累積專業能力。", dataStatus: "pending" },
    { id: "challenge-preview", universityName: "候選大學 C（資料匯入後顯示）", departmentName: "適性科系 C", channel: "分發入學 · 預覽", category: "挑戰", fitScore: Math.min(98, baseline + 12), difficulty: 5, description: "門檻較高的挑戰路線，成功後可能開啟更多資源。", dataStatus: "pending" },
    { id: "surprise-preview", universityName: "候選大學 D（資料匯入後顯示）", departmentName: "跨域科系 D", channel: "特殊選項 · 預覽", category: "意外", fitScore: Math.max(35, baseline - 2), difficulty: 4, description: "不完全依照目前強項，可能帶來意外的成長方向。", dataStatus: "pending" },
  ];
}
