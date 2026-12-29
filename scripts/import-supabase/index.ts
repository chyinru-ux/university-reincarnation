import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { loadEnvConfig } from "@next/env";
import { createClient } from "@supabase/supabase-js";

type AdmissionRow = { departmentCode: string; departmentLabel: string; admittedCount: number | null; minimumScore: number | null; scoringRules: string[]; sourceUrl: string; dataStatus: "collected" };
type NormalizedAdmissions = { rows: AdmissionRow[] };

function splitSchoolAndDepartment(label: string) {
  const match = label.match(/^(.+?(?:科技大學|大學|學院))(.*)$/);
  return match ? { universityName: match[1].trim(), departmentName: match[2].trim() || "學士班" } : { universityName: "未分組學校", departmentName: label };
}

async function main() {
  loadEnvConfig(process.cwd());
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("請先在 .env.local 設定 NEXT_PUBLIC_SUPABASE_URL 與 SUPABASE_SERVICE_ROLE_KEY");
  const supabase = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
  const input = resolve(process.argv[2] ?? "data/normalized/uac_admissions.json");
  const data = JSON.parse(await readFile(input, "utf8")) as NormalizedAdmissions;
  const importRow = async (row: AdmissionRow) => {
    const { universityName, departmentName } = splitSchoolAndDepartment(row.departmentLabel);
    const universityValues = { official_name: universityName, data_year: 115, data_status: "collected", is_active: false };
    const { data: existingUniversity, error: universityLookupError } = await supabase.from("universities").select("id").eq("official_name", universityName).eq("data_year", 115).limit(1).maybeSingle();
    if (universityLookupError) throw universityLookupError;
    let university = existingUniversity;
    if (!university) {
      const { data, error } = await supabase.from("universities").insert(universityValues).select("id").single();
      if (error) throw error;
      university = data;
    }

    const departmentValues = { university_id: university.id, name: departmentName, degree_level: "學士班", data_year: 115, admission_status: "collected" };
    const { data: existingDepartment, error: departmentLookupError } = await supabase.from("departments").select("id").eq("university_id", university.id).eq("name", departmentName).eq("data_year", 115).limit(1).maybeSingle();
    if (departmentLookupError) throw departmentLookupError;
    let department = existingDepartment;
    if (!department) {
      const { data, error } = await supabase.from("departments").insert(departmentValues).select("id").single();
      if (error) throw error;
      department = data;
    }

    const admissionValues = { department_id: department.id, source_department_code: row.departmentCode, admission_year: 115, admission_channel: "分發入學", admitted_count: row.admittedCount, minimum_score: row.minimumScore, scoring_rules: row.scoringRules, source_url: row.sourceUrl, data_status: row.dataStatus };
    const { data: existingAdmission, error: admissionLookupError } = await supabase.from("admission_records").select("id").eq("source_department_code", row.departmentCode).eq("admission_year", 115).eq("admission_channel", "分發入學").limit(1).maybeSingle();
    if (admissionLookupError) throw admissionLookupError;
    if (existingAdmission) {
      const { error } = await supabase.from("admission_records").update(admissionValues).eq("id", existingAdmission.id);
      if (error) throw error;
    } else {
      const { error } = await supabase.from("admission_records").insert(admissionValues);
      if (error) throw error;
    }
  };

  let imported = 0;
  for (let offset = 0; offset < data.rows.length; offset += 25) {
    const batch = data.rows.slice(offset, offset + 25);
    await Promise.all(batch.map(importRow));
    imported += batch.length;
    console.log(`Processed ${imported}/${data.rows.length} admission rows...`);
  }
  console.log(`Imported ${imported} admission rows into Supabase.`);
}

void main().catch((error: unknown) => {
  console.error("Supabase import failed:", error);
  process.exitCode = 1;
});
