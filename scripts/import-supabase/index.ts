import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createClient } from "@supabase/supabase-js";

type AdmissionRow = { departmentCode: string; departmentLabel: string; admittedCount: number | null; minimumScore: number | null; scoringRules: string[]; sourceUrl: string; dataStatus: "collected" };
type NormalizedAdmissions = { rows: AdmissionRow[] };

function splitSchoolAndDepartment(label: string) {
  const match = label.match(/^(.+?(?:科技大學|大學|學院))(.*)$/);
  return match ? { universityName: match[1].trim(), departmentName: match[2].trim() || "學士班" } : { universityName: "未分組學校", departmentName: label };
}

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("請先在 .env.local 設定 NEXT_PUBLIC_SUPABASE_URL 與 SUPABASE_SERVICE_ROLE_KEY");
  const supabase = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
  const input = resolve(process.argv[2] ?? "data/normalized/uac_admissions.json");
  const data = JSON.parse(await readFile(input, "utf8")) as NormalizedAdmissions;
  let imported = 0;
  for (const row of data.rows) {
    const { universityName, departmentName } = splitSchoolAndDepartment(row.departmentLabel);
    const { data: university, error: universityError } = await supabase.from("universities").upsert({ official_name: universityName, data_year: 115, data_status: "collected", is_active: false }, { onConflict: "official_name,data_year" }).select("id").single();
    if (universityError) throw universityError;
    const { data: department, error: departmentError } = await supabase.from("departments").upsert({ university_id: university.id, name: departmentName, degree_level: "學士班", data_year: 115, admission_status: "collected" }, { onConflict: "university_id,name,data_year" }).select("id").single();
    if (departmentError) throw departmentError;
    const { error: admissionError } = await supabase.from("admission_records").upsert({ department_id: department.id, source_department_code: row.departmentCode, admission_year: 115, admission_channel: "分發入學", admitted_count: row.admittedCount, minimum_score: row.minimumScore, scoring_rules: row.scoringRules, source_url: row.sourceUrl, data_status: row.dataStatus }, { onConflict: "source_department_code,admission_year,admission_channel" });
    if (admissionError) throw admissionError;
    imported += 1;
  }
  console.log(`Imported ${imported} admission rows into Supabase.`);
}

void main();
