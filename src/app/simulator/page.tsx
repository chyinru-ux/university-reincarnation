"use client";

import { useState } from "react";
import { generateAdmissionOptions } from "@/modules/admission";
import type { AdmissionOption } from "@/modules/admission";
import { generateCharacterCard } from "@/modules/character";
import type { CharacterCard } from "@/modules/character";

type Stage = "character" | "admission";

function toStars(value: number) { return Math.max(1, Math.min(5, Math.round(value / 20))); }

function StarRating({ label, value }: { label: string; value: number }) {
  const stars = toStars(value);
  return <div className="rounded-xl border border-[#d9d2c5] bg-[#fbfaf6] px-3 py-2.5"><p className="text-[10px] font-bold tracking-[0.16em] text-[#81796c]">{label}</p><div className="mt-1 flex items-center gap-0.5" aria-label={`${label}${stars}顆星`}><span className="text-lg leading-none tracking-tight text-[#b47742]">{[0, 1, 2, 3, 4].map((index) => <span key={index} className={index < stars ? "text-[#b47742]" : "text-[#d8d1c5]"}>★</span>)}</span><span className="ml-1 text-xs text-[#81796c]">{stars}/5</span></div></div>;
}

function Info({ label, value }: { label: string; value: string | number }) {
  return <div className="rounded-xl border border-[#d9d2c5] bg-[#fbfaf6] px-3 py-2.5"><p className="text-[10px] font-bold tracking-[0.16em] text-[#81796c]">{label}</p><p className="mt-1 truncate text-sm font-semibold text-[#273633]">{value}</p></div>;
}

function CharacterCardView({ character }: { character: CharacterCard }) {
  return <article className="overflow-hidden rounded-[1.4rem] border border-[#d8d0c3] bg-[#f8f6f0] shadow-[0_18px_45px_rgba(63,55,42,0.12)]"><header className="bg-[#2d4b45] px-5 py-4 text-[#f8f3e8] md:px-7 md:py-5"><div className="flex items-center justify-between"><div><p className="font-serif text-lg tracking-wide">大學生學系轉生模擬器</p><p className="mt-0.5 text-[10px] tracking-[0.22em] text-[#d6d8c9]">CHARACTER PROFILE · PREVIEW</p></div><span className="font-mono text-[11px] text-[#d6d8c9]">{character.id}</span></div><div className="mt-5"><p className="text-xs text-[#d6d8c9]">角色姓名</p><h2 className="mt-1 font-serif text-4xl tracking-tight md:text-5xl">{character.name}</h2></div></header><div className="p-4 md:p-5"><p className="font-serif text-base leading-7 text-[#4d514b]">{character.narrative}</p><div className="my-4 h-px bg-[#d9d2c5]" /><div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"><Info label="居住地區" value={character.region} /><Info label="家庭背景" value={character.family.label} /><StarRating label="家庭資源" value={character.family.resources} /><StarRating label="初始壓力" value={character.family.pressure} /><Info label="就讀高中" value={character.highSchool} /><Info label="校排" value={`前 ${character.rankPercentile}%`} /><StarRating label="潛力指數" value={character.potential} /><Info label="資料狀態" value="待驗證" /></div><div className="mt-3 grid gap-2.5 sm:grid-cols-2"><div className="rounded-xl border border-[#cdd8d0] bg-[#edf2ec] px-4 py-3"><p className="text-[10px] font-bold tracking-[0.16em] text-[#527064]">強項</p><p className="mt-1 font-serif text-base font-bold text-[#2d4b45]">{character.strengths.join(" ・ ")}</p></div><div className="rounded-xl border border-[#e2d4c1] bg-[#f5eee4] px-4 py-3"><p className="text-[10px] font-bold tracking-[0.16em] text-[#9a6e46]">待成長</p><p className="mt-1 font-serif text-base font-bold text-[#644b36]">{character.weakness}</p></div></div><p className="mt-3 text-[11px] leading-5 text-[#81796c]">預覽模式：高中資料匯入並完成驗證後，將依畢業生人數進行加權抽選。</p></div></article>;
}

function AdmissionView({ options, onSelect }: { options: AdmissionOption[]; onSelect: (option: AdmissionOption) => void }) {
  return <section><div className="mb-5"><p className="text-xs font-bold tracking-[0.24em] text-[#527064]">PHASE 2 · ADMISSION OPTIONS</p><h1 className="mt-2 font-serif text-3xl tracking-tight text-[#273633] md:text-4xl">接下來，你想去哪裡？</h1><p className="mt-2 font-serif text-sm leading-6 text-[#62645d]">根據目前角色卡產生的預覽候選。正式接入招生資料後，這裡會顯示真實學校、科系與資料年度。</p></div><div className="grid gap-3 md:grid-cols-2">{options.map((option) => <button key={option.id} onClick={() => onSelect(option)} className="group rounded-[1.2rem] border border-[#d8d0c3] bg-[#f8f6f0] p-5 text-left shadow-[0_12px_30px_rgba(63,55,42,0.07)] transition hover:-translate-y-0.5 hover:border-[#527064] hover:shadow-[0_16px_34px_rgba(63,55,42,0.12)]"><div className="flex items-center justify-between"><span className="rounded-full bg-[#e5eee8] px-3 py-1 text-xs font-bold text-[#527064]">{option.category}選項</span><span className="text-xs font-bold text-[#9a6e46]">資料待驗證</span></div><h2 className="mt-4 font-serif text-xl font-bold text-[#273633]">{option.universityName}</h2><p className="mt-1 text-base font-bold text-[#4d514b]">{option.departmentName}</p><p className="mt-3 text-xs font-bold text-[#81796c]">{option.channel}</p><p className="mt-3 font-serif text-sm leading-6 text-[#62645d]">{option.description}</p><div className="mt-4 flex items-center justify-between border-t border-[#e1dbd0] pt-3 text-xs font-bold text-[#81796c]"><span>興趣契合度 {option.fitScore}/100</span><span>挑戰 {"★".repeat(option.difficulty)}{"☆".repeat(5 - option.difficulty)}</span></div></button>)}</div></section>;
}

export default function SimulatorPage() {
  const [stage, setStage] = useState<Stage>("character");
  const [character, setCharacter] = useState<CharacterCard | null>(null);
  const [options, setOptions] = useState<AdmissionOption[]>([]);
  const [selected, setSelected] = useState<AdmissionOption | null>(null);
  const createCharacter = () => { setSelected(null); setOptions([]); setCharacter(generateCharacterCard()); setStage("character"); };
  const openAdmission = () => { if (!character) return; setOptions(generateAdmissionOptions(character)); setStage("admission"); };

  return <main className="min-h-screen bg-[#eeeae1] px-4 py-6 font-bold md:flex md:items-center md:px-8 md:py-8"><div className="mx-auto w-full max-w-5xl">{stage === "admission" && !selected ? <AdmissionView options={options} onSelect={setSelected} /> : !character ? <section className="rounded-[1.4rem] border border-[#d8d0c3] bg-[#f8f6f0] p-8 text-center shadow-[0_18px_45px_rgba(63,55,42,0.08)] md:p-14"><p className="text-xs tracking-[0.24em] text-[#527064]">PHASE 1 · CHARACTER GENERATOR</p><h1 className="mt-4 font-serif text-4xl tracking-tight text-[#273633] md:text-5xl">你的大學人生，從這張卡開始</h1><p className="mx-auto mt-4 max-w-xl font-serif text-base leading-7 text-[#62645d]">高中、校排、家庭背景與潛力會一起組成你的起點。生成角色後，你才會看到下一步的升學選擇。</p><button onClick={createCharacter} className="mt-8 rounded-full bg-[#2d4b45] px-7 py-3.5 font-serif text-sm text-[#f8f3e8] transition hover:bg-[#3d625a]">生成我的角色卡</button></section> : selected ? <section className="rounded-[1.4rem] border border-[#d8d0c3] bg-[#f8f6f0] p-8 text-center shadow-[0_18px_45px_rgba(63,55,42,0.08)] md:p-14"><p className="text-xs tracking-[0.24em] text-[#527064]">ADMISSION SELECTED</p><h1 className="mt-4 font-serif text-3xl text-[#273633]">你選擇了 {selected.departmentName}</h1><p className="mt-3 font-serif text-[#62645d]">下一步將進入大學生活模擬。特殊經歷系統會在後續加入。</p><button onClick={() => setStage("admission")} className="mt-7 rounded-full bg-[#2d4b45] px-6 py-3 font-serif text-sm text-[#f8f3e8]">返回選擇</button></section> : <><CharacterCardView character={character} /><div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:justify-end"><button onClick={createCharacter} className="rounded-full border border-[#c8c0b3] bg-[#f8f6f0] px-5 py-2.5 font-serif text-sm text-[#4d514b] transition hover:border-[#527064] hover:text-[#2d4b45]">重新生成</button><button onClick={openAdmission} className="rounded-full bg-[#2d4b45] px-5 py-2.5 font-serif text-sm text-[#f8f3e8] transition hover:bg-[#3d625a]">進入升學選擇</button></div></>}</div></main>;
}
