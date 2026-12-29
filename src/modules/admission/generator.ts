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

export function generateAdmissionOptions(character: CharacterCard): AdmissionOption[] {
  const ordered = [...usableRows].sort((a, b) => (a.minimumScore ?? 0) - (b.minimumScore ?? 0));
  const abilityPercentile = Math.max(5, Math.min(95, 100 - character.rankPercentile + Math.round(character.potential * 0.18)));
  const offset = hash(character.id) % ordered.length;
  const candidates = ordered.map((row, index) => ({ row, scorePercentile: (index / Math.max(1, ordered.length - 1)) * 100 }));
  const nearby = candidates.filter(({ scorePercentile }) => scorePercentile <= abilityPercentile + 22 && scorePercentile >= abilityPercentile - 42);
  const pool = nearby.length >= 4 ? nearby : candidates;
  const selected = [
    pool.filter(({ scorePercentile }) => scorePercentile <= abilityPercentile - 12),
    pool.filter(({ scorePercentile }) => scorePercentile > abilityPercentile - 12 && scorePercentile <= abilityPercentile + 8),
    pool.filter(({ scorePercentile }) => scorePercentile > abilityPercentile + 8),
  ].map((group, groupIndex) => group[(offset + groupIndex * 13) % Math.max(1, group.length)] ?? pool[(offset + groupIndex) % pool.length]);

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
