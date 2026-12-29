import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

type FacilityRow = {
  academicYear: number;
  schoolType: string;
  universityCode: string;
  universityName: string;
  city: string;
  dormitoryBeds: number | null;
  ownedDormitoryBeds: number | null;
  staffDormitoryBeds: number | null;
  staffFamilyUnits: number | null;
  campusBaseArea: number | null;
  outdoorSportsArea: number | null;
  otherCampusArea: number | null;
  unusableArea: number | null;
  sourceUrl: string;
  dataStatus: "collected";
};

const input = resolve(process.argv[2] ?? "data/raw/moe_university_facilities.csv");
const output = resolve(process.argv[3] ?? "data/normalized/moe_university_facilities.json");

function parseCsvLine(line: string): string[] {
  const values: string[] = [];
  let value = "";
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '"') quoted = !quoted;
    else if (character === "," && !quoted) { values.push(value.trim()); value = ""; }
    else value += character;
  }
  values.push(value.trim());
  return values;
}

function numberOrNull(value: string): number | null {
  const number = Number(value.replaceAll(",", "").trim());
  return Number.isFinite(number) ? number : null;
}

async function main() {
  const content = await readFile(input, "utf8");
  const lines = content.replace(/^\uFEFF/, "").split(/\r?\n/).filter(Boolean);
  const rows = lines.slice(1).map(parseCsvLine).map((columns): FacilityRow => ({
    academicYear: Number(columns[0]), schoolType: columns[1], universityCode: columns[2], universityName: columns[3], city: columns[4],
    dormitoryBeds: numberOrNull(columns[5]), ownedDormitoryBeds: numberOrNull(columns[6]), staffDormitoryBeds: numberOrNull(columns[7]), staffFamilyUnits: numberOrNull(columns[8]),
    campusBaseArea: numberOrNull(columns[9]), outdoorSportsArea: numberOrNull(columns[10]), otherCampusArea: numberOrNull(columns[11]), unusableArea: numberOrNull(columns[12]),
    sourceUrl: "https://stats.moe.gov.tw/files/opendata/land.csv", dataStatus: "collected",
  }));

  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, `${JSON.stringify({ source: "教育部統計處", generatedAt: new Date().toISOString(), rowCount: rows.length, rows }, null, 2)}\n`, "utf8");
  console.log(`Imported ${rows.length} university facility rows from ${input}`);
}

void main();
