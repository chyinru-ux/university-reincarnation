import type { CharacterCard, FamilyBackground } from "./types";

const surnames = ["林", "陳", "黃", "張", "李", "吳", "許", "鄭"];
const givenNames = ["知遠", "雨晴", "子謙", "若彤", "承恩", "語珊", "昱辰", "安禾"];
const regions = ["北部城市", "北部郊區", "中部城市", "中部小鎮", "南部城市", "南部鄉鎮", "東部地區"];
const strengths = ["文字表達", "邏輯分析", "數理推理", "人際溝通", "創意設計", "動手實作", "觀察與研究"];
const families: FamilyBackground[] = [
  { label: "穩定支持型", description: "家庭能提供穩定的生活支持，也鼓勵你探索自己的方向。", resources: 70, pressure: 35 },
  { label: "務實成長型", description: "家人重視實際成果，你需要在期待與興趣之間找到平衡。", resources: 50, pressure: 60 },
  { label: "自主摸索型", description: "你很早就習慣安排自己的生活，遇到選擇時通常靠自己判斷。", resources: 35, pressure: 45 },
  { label: "高期待型", description: "家庭對你的未來有明確期待，這份期待可能成為動力，也可能帶來壓力。", resources: 75, pressure: 80 },
];

function pick<T>(items: T[], random: () => number): T { return items[Math.floor(random() * items.length)]; }

function createId(random: () => number): string { return `TGO-${new Date().getFullYear()}-${Math.floor(random() * 900000 + 100000)}`; }

export function generateCharacterCard(random = Math.random): CharacterCard {
  const rankPercentile = Math.floor(random() * 100) + 1;
  const family = pick(families, random);
  const primaryStrength = pick(strengths, random);
  const secondaryStrength = pick(strengths.filter((item) => item !== primaryStrength), random);
  const potential = Math.max(1, Math.min(100, Math.round(70 - rankPercentile * 0.35 + random() * 30)));
  const region = pick(regions, random);

  return {
    id: createId(random), name: `${pick(surnames, random)}${pick(givenNames, random)}`, region,
    family, highSchool: "高中資料匯入後生成", highSchoolDataStatus: "pending", rankPercentile,
    potential, strengths: [primaryStrength, secondaryStrength],
    weakness: pick(strengths.filter((item) => item !== primaryStrength && item !== secondaryStrength), random),
    narrative: `你出生在${region}，來自「${family.label}」家庭。接下來，你將用自己的選擇決定這張角色卡的下一頁。`,
  };
}
