import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

type HighSchoolRow = { academicYear: number; schoolCode: string; schoolName: string; cityCode: string; city: string; graduateCount: number; sourceUrl: string; dataStatus: "collected" };
const input = resolve(process.argv[2] ?? "data/raw/moe_high_school_departments.csv");
const output = resolve(process.argv[3] ?? "data/normalized/moe_high_schools.json");

function parseCsvLine(line: string): string[] { const values: string[] = []; let value = ""; let quoted = false; for (const character of line) { if (character === '"') quoted = !quoted; else if (character === "," && !quoted) { values.push(value.trim()); value = ""; } else value += character; } values.push(value.trim()); return values; }
function numberOrZero(value: string) { const number = Number(value.replaceAll(",", "").trim()); return Number.isFinite(number) ? number : 0; }

async function main() {
  const content = await readFile(input, "utf8");
  const lines = content.replace(/^\uFEFF/, "").split(/\r?\n/).filter(Boolean);
  const aggregate = new Map<string, HighSchoolRow>();
  for (const columns of lines.slice(1).map(parseCsvLine)) {
    if (columns[5] === "J") continue;
    const key = `${columns[0]}-${columns[3]}`;
    const current = aggregate.get(key) ?? { academicYear: Number(columns[0]), schoolCode: columns[3], schoolName: columns[4], cityCode: columns[1], city: columns[2], graduateCount: 0, sourceUrl: "https://stats.moe.gov.tw/files/opendata/base2.csv", dataStatus: "collected" };
    current.graduateCount += numberOrZero(columns[27]) + numberOrZero(columns[28]);
    aggregate.set(key, current);
  }
  const rows = [...aggregate.values()];
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, `${JSON.stringify({ source: "教育部統計處", generatedAt: new Date().toISOString(), rowCount: rows.length, rows }, null, 2)}\n`, "utf8");
  console.log(`Imported ${rows.length} high-school/year rows from ${input}`);
}
void main();
