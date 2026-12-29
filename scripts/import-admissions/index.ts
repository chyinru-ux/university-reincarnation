import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

type PdfParser = (buffer: Buffer) => Promise<{ text: string; numpages: number }>;
type AdmissionRow = {
  admissionYear: number;
  admissionChannel: "分發入學";
  departmentCode: string;
  departmentLabel: string;
  admittedCount: number | null;
  minimumScore: number | null;
  scoringRules: string[];
  sourceUrl: string;
  dataStatus: "collected";
};

// pdf-parse does not ship TypeScript declarations in the installed version.
// Keeping the small adapter here makes the import script independent of the UI.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const parsePdf = require("pdf-parse") as PdfParser;

const input = resolve(process.argv[2] ?? "data/raw/uac/115_04.pdf");
const output = resolve(process.argv[3] ?? "data/normalized/uac_admissions.json");
const sourceUrl = "https://www2.uac.edu.tw/115data/115_04.pdf";

const subjectPattern = /(?:國|英|數A|數B|數甲|數乙|物|化|生|歷|地|公|社|自)x\d+(?:\.\d+)?/g;

function parseBlock(code: string, block: string): AdmissionRow | null {
  const compact = block.replace(/\s+/g, " ").trim();
  const firstSubject = compact.search(subjectPattern);
  const departmentLabel = (firstSubject > 0 ? compact.slice(0, firstSubject) : compact.slice(0, 80)).trim();
  const scoringRules = compact.match(subjectPattern) ?? [];
  const scoreMatch = compact.match(/(\d{1,3})(\d{3}\.\d{2})/);

  return {
    admissionYear: 115,
    admissionChannel: "分發入學",
    departmentCode: code,
    departmentLabel,
    admittedCount: scoreMatch ? Number(scoreMatch[1]) : null,
    minimumScore: scoreMatch ? Number(scoreMatch[2]) : null,
    scoringRules,
    sourceUrl,
    dataStatus: "collected",
  };
}

async function main() {
  const pdf = await parsePdf(await readFile(input));
  const records = [...pdf.text.matchAll(/(?:^|\n)(\d{4})\s*([\s\S]*?)(?=(?:\n\d{4}\s)|$)/g)]
    .map((match) => parseBlock(match[1], match[2]))
    .filter((row): row is AdmissionRow => row !== null);
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, `${JSON.stringify({ source: "大學考試入學分發委員會", sourceFile: input, generatedAt: new Date().toISOString(), pageCount: pdf.numpages, rowCount: records.length, rows: records }, null, 2)}\n`, "utf8");
  console.log(`Imported ${records.length} UAC admission rows from ${input}`);
}

void main();
