import officialData from "../../../data/normalized/uac_admissions.json";
import type { CharacterCard } from "@/modules/character";
import type { AdmissionOption } from "./types";

type OfficialAdmissionRow = {
  departmentCode: string;
  departmentLabel: string;
  admittedCount: number | null;
  minimumScore: number | null;
  scoringRules: string[];
  dataStatus: "collected";
};

const rows = officialData.rows as OfficialAdmissionRow[];
const usableRows = rows.filter((row) => row.minimumScore !== null && row.departmentLabel.length > 3);

function splitSchoolAndDepartment(label: string): { universityName: string; departmentName: string } {
  const match = label.match(/^(.+?(?:科技大學|大學|學院))(.*)$/);
  if (!match) return { universityName: "大學校系", departmentName: label };
  return { universityName: match[1].trim(), departmentName: match[2].trim() || "學士班" };
}

function hash(value: string): number {
  return [...value].reduce((total, character) => (total * 31 + character.charCodeAt(0)) >>> 0, 7);
}

function difficultyFor(rank: number): number {
  if (rank < 25) return 2;
  if (rank < 50) return 3;
  if (rank < 75) return 4;
  return 5;
}

const departmentFamilies = ["資訊", "電機", "機械", "土木", "化工", "商", "財經", "外語", "中文", "心理", "法律", "設計", "建築", "醫", "護理", "生物", "農", "觀光", "傳播", "社會", "教育", "數學", "物理", "地理"];

function familyFor(name: string): string {
  return departmentFamilies.find((family) => name.includes(family)) ?? name.slice(0, 4);
}

function chooseDiverseNearby<T extends { scorePercentile: number; row: OfficialAdmissionRow }>(candidates: T[], target: number): T[] {
  const chosen: T[] = [];
  const families = new Set<string>();
  for (const candidate of [...candidates].sort((a, b) => Math.abs(a.scorePercentile - target) - Math.abs(b.scorePercentile - target))) {
    const { departmentName } = splitSchoolAndDepartment(candidate.row.departmentLabel);
    const family = familyFor(departmentName);
    if (families.has(family)) continue;
    families.add(family);
    chosen.push(candidate);
    if (chosen.length === 3) break;
  }
  if (chosen.length < 3) {
    for (const candidate of candidates) {
      if (!chosen.includes(candidate)) chosen.push(candidate);
      if (chosen.length === 3) break;
    }
  }
  return chosen;
}

export function generateAdmissionOptions(character: CharacterCard): AdmissionOption[] {
  const ordered = [...usableRows].sort((a, b) => (a.minimumScore ?? 0) - (b.minimumScore ?? 0));
  const abilityPercentile = Math.max(5, Math.min(95, Math.round((100 - character.rankPercentile) * 0.8 + character.potential * 0.2)));
  const candidates = ordered.map((row, index) => ({ row, scorePercentile: (index / Math.max(1, ordered.length - 1)) * 100 }));
  const nearby = candidates.filter(({ scorePercentile }) => scorePercentile >= abilityPercentile - 9 && scorePercentile <= abilityPercentile + 9);
  const pool = nearby.length >= 8 ? nearby : candidates;
  const selected = chooseDiverseNearby(pool, abilityPercentile);

  return selected.map(({ row, scorePercentile }, index) => {
    const { universityName, departmentName } = splitSchoolAndDepartment(row.departmentLabel);
    const category = index === 0 ? "穩健" : index === 1 ? "匹配" : "挑戰";
    const fitScore = Math.max(45, Math.min(98, Math.round(100 - Math.abs(abilityPercentile - scorePercentile) * 1.25)));
    return {
      id: `uac-${row.departmentCode}`,
      universityName,
      departmentName,
      channel: "分發入學 · 115學年度",
      category,
      fitScore,
      difficulty: difficultyFor(scorePercentile),
      description: `官方資料：最低錄取分數 ${row.minimumScore}，錄取 ${row.admittedCount ?? "未揭露"} 人；採計 ${row.scoringRules.join("、") || "依簡章"}。`,
      dataStatus: row.dataStatus,
    };
  });
}
