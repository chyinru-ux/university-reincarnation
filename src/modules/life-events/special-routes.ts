import type { LifeStats, SpecialRoute } from "./types";

export const specialRoutes: SpecialRoute[] = [
  { id: "retake", name: "重考", summary: "暫停原本節奏，重新準備下一次考試。", requirement: "學業 35 以上、壓力 65 以下", effects: { academic: 12, experience: 8, wealth: -12, stress: 10 }, consequence: "你獲得重新選擇的機會，但會延後畢業與增加生活成本。" },
  { id: "transfer", name: "轉系", summary: "把對原科系的疑問，變成一次正式的轉換。", requirement: "學業 45 以上、經驗 25 以上", effects: { academic: -4, experience: 14, social: -6, stress: 8 }, consequence: "你需要補修先修課，也要重新建立系上的人際網絡。" },
  { id: "double-major", name: "雙主修", summary: "在原本科系之外，挑戰另一套專業訓練。", requirement: "學業 65 以上、壓力 55 以下", effects: { academic: 8, experience: 15, social: -5, stress: 12 }, consequence: "履歷多了一條路，但每週可自由運用的時間明顯變少。" },
  { id: "leave", name: "休學", summary: "先離開課表一段時間，整理身體、經濟或人生方向。", requirement: "壓力 75 以上，或財務 20 以下", effects: { academic: -8, experience: 10, wealth: 8, stress: -25 }, consequence: "你暫時離開校園，換來恢復狀態與重新規劃的空間。" },
];

export function canStartSpecialRoute(route: SpecialRoute, stats: LifeStats): boolean {
  if (route.id === "retake") return stats.academic >= 35 && stats.stress <= 65;
  if (route.id === "transfer") return stats.academic >= 45 && stats.experience >= 25;
  if (route.id === "double-major") return stats.academic >= 65 && stats.stress <= 55;
  return stats.stress >= 75 || stats.wealth <= 20;
}
