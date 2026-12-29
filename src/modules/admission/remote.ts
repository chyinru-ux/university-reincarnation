import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import type { CharacterCard } from "@/modules/character";
import type { AdmissionOption } from "./types";

type RemoteRow = { source_department_code: string; minimum_score: number | null; admitted_count: number | null; scoring_rules: string[] | null; departments: { name: string; universities: { official_name: string } | null } | null };

const departmentFamilies = ["資訊", "電機", "機械", "土木", "化工", "商", "財經", "外語", "中文", "心理", "法律", "設計", "建築", "醫", "護理", "生物", "農", "觀光", "傳播", "社會", "教育", "數學", "物理", "地理"];

function familyFor(name: string): string {
  return departmentFamilies.find((family) => name.includes(family)) ?? name.slice(0, 4);
}

export async function fetchRemoteAdmissionOptions(character: CharacterCard): Promise<AdmissionOption[] | null> {
  const client = createBrowserSupabaseClient();
  if (!client) return null;
  const { data, error } = await client.from("admission_records").select("source_department_code, minimum_score, admitted_count, scoring_rules, departments!inner(name, universities!inner(official_name))").eq("admission_year", 115).eq("admission_channel", "分發入學").not("minimum_score", "is", null).limit(3000);
  if (error || !data || data.length < 3) return null;
  const uniqueRows = [...new Map((data as unknown as RemoteRow[]).map((row) => [row.source_department_code, row])).values()];
  const rows = uniqueRows.sort((a, b) => (a.minimum_score ?? 0) - (b.minimum_score ?? 0));
  const ability = Math.max(5, Math.min(95, Math.round((100 - character.rankPercentile) * 0.8 + character.potential * 0.2)));
  const index = Math.min(rows.length - 1, Math.round((ability / 100) * (rows.length - 1)));
  const windowSize = Math.max(12, Math.round(rows.length * 0.08));
  const nearby = rows.slice(Math.max(0, index - windowSize), Math.min(rows.length, index + windowSize + 1)).sort((a, b) => Math.abs(rows.indexOf(a) - index) - Math.abs(rows.indexOf(b) - index));
  const picks: RemoteRow[] = [];
  const families = new Set<string>();
  for (const row of nearby) {
    const family = familyFor(row.departments?.name ?? "未命名科系");
    if (families.has(family)) continue;
    families.add(family);
    picks.push(row);
    if (picks.length === 3) break;
  }
  for (const row of nearby) {
    if (picks.length === 3) break;
    if (!picks.includes(row)) picks.push(row);
  }
  return picks.map((row, position) => ({
    id: `remote-${row.source_department_code}`,
    universityName: row.departments?.universities?.official_name ?? "未命名大學",
    departmentName: row.departments?.name ?? "未命名科系",
    channel: "分發入學 · 115學年度 · Supabase",
    category: position === 0 ? "穩健" : position === 1 ? "匹配" : "挑戰",
    fitScore: Math.max(45, 98 - position * 4),
    difficulty: position + 2,
    description: `資料庫資料：最低錄取分數 ${row.minimum_score}，錄取 ${row.admitted_count ?? "未揭露"} 人；採計 ${(row.scoring_rules ?? []).join("、") || "依簡章"}。`,
    dataStatus: "collected",
  }));
}
