import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import type { CharacterCard } from "@/modules/character";
import type { AdmissionOption } from "./types";

type RemoteRow = { source_department_code: string; minimum_score: number | null; admitted_count: number | null; scoring_rules: string[] | null; departments: { name: string; universities: { official_name: string } | null } | null };

export async function fetchRemoteAdmissionOptions(character: CharacterCard): Promise<AdmissionOption[] | null> {
  const client = createBrowserSupabaseClient();
  if (!client) return null;
  const { data, error } = await client.from("admission_records").select("source_department_code, minimum_score, admitted_count, scoring_rules, departments!inner(name, universities!inner(official_name))").eq("admission_year", 115).eq("admission_channel", "分發入學").not("minimum_score", "is", null).limit(3000);
  if (error || !data || data.length < 3) return null;
  const rows = (data as unknown as RemoteRow[]).sort((a, b) => (a.minimum_score ?? 0) - (b.minimum_score ?? 0));
  const ability = Math.max(0, Math.min(100, 100 - character.rankPercentile + Math.round(character.potential * 0.18)));
  const index = Math.min(rows.length - 1, Math.round((ability / 100) * (rows.length - 1)));
  const picks = [rows[Math.max(0, index - 140)], rows[index], rows[Math.min(rows.length - 1, index + 140)]];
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
