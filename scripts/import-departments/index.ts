import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

type DepartmentRow = {
  academicYear: number;
  universityCode: string;
  universityName: string;
  departmentCode: string;
  departmentName: string;
  studyMode: string;
  degreeLevel: string;
  studentCount: number | null;
  graduateCount: number | null;
  city: string;
  system: string;
  sourceUrl: string;
  dataStatus: "collected";
};

const input = resolve(process.argv[2] ?? "data/raw/moe_university_departments.csv");
const output = resolve(process.argv[3] ?? "data/normalized/moe_undergraduate_departments.json");

function numberOrNull(value: string): number | null {
  const number = Number(value.trim());
  return Number.isFinite(number) ? number : null;
}

function parseLine(line: string): string[] {
  return line.split(",").map((value) => value.trim());
}

async function main() {
  const content = await readFile(input, "utf8");
  const lines = content.replace(/^\uFEFF/, "").split(/\r?\n/).filter(Boolean);
  const rows = lines.slice(1).map(parseLine).filter((columns) => columns[6] === "B 學士").map((columns): DepartmentRow => ({
    academicYear: Number(columns[0]), universityCode: columns[1], universityName: columns[2], departmentCode: columns[3], departmentName: columns[4],
    studyMode: columns[5], degreeLevel: columns[6], studentCount: numberOrNull(columns[7]), graduateCount: numberOrNull(columns[9]), city: columns[10], system: columns[11],
    sourceUrl: "https://stats.moe.gov.tw/files/opendata/sdata.csv", dataStatus: "collected",
  }));

  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, `${JSON.stringify({ source: "教育部統計處", generatedAt: new Date().toISOString(), rowCount: rows.length, rows }, null, 2)}\n`, "utf8");
  console.log(`Imported ${rows.length} undergraduate department rows from ${input}`);
}

void main();
