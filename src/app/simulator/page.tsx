"use client";

import { useState } from "react";
import { generateCharacterCard } from "@/modules/character";
import type { CharacterCard } from "@/modules/character";

function Info({ label, value }: { label: string; value: string | number }) {
  return <div className="rounded-xl border border-slate-200/80 bg-white/70 px-3 py-2.5"><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">{label}</p><p className="mt-1 truncate text-sm font-bold text-slate-800">{value}</p></div>;
}

function CharacterCardView({ character }: { character: CharacterCard }) {
  return <article className="overflow-hidden rounded-[2rem] border border-white/80 bg-white/90 shadow-[0_24px_70px_rgba(31,64,81,0.16)] backdrop-blur">
    <div className="bg-gradient-to-br from-[#176b78] via-[#217e84] to-[#5aa58e] px-5 py-4 text-white md:px-7 md:py-5">
      <div className="flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[0.24em] text-teal-100">UNIVERSITY REINCARNATION</p><p className="mt-1 text-xs font-medium text-teal-50">Character profile · preview</p></div><span className="rounded-full border border-white/30 px-3 py-1 font-mono text-[11px] text-teal-50">{character.id}</span></div>
      <div className="mt-5 flex items-end justify-between gap-4"><div><p className="text-xs font-semibold text-teal-100">你的角色名稱</p><h2 className="mt-1 text-3xl font-black tracking-tight md:text-4xl">{character.name}</h2></div><div className="hidden text-right sm:block"><p className="text-[10px] font-bold uppercase tracking-widest text-teal-100">POTENTIAL</p><p className="text-3xl font-black">{character.potential}<span className="text-sm font-semibold text-teal-100"> /100</span></p></div></div>
    </div>
    <div className="p-4 md:p-5">
      <p className="text-sm leading-6 text-slate-600">{character.narrative}</p>
      <div className="my-4 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"><Info label="居住地區" value={character.region} /><Info label="家庭背景" value={character.family.label} /><Info label="家庭資源" value={`${character.family.resources}/100`} /><Info label="初始壓力" value={`${character.family.pressure}/100`} /><Info label="就讀高中" value={character.highSchool} /><Info label="校排" value={`前 ${character.rankPercentile}%`} /><Info label="潛力指數" value={`${character.potential}/100`} /><Info label="資料狀態" value="待驗證" /></div>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2"><div className="rounded-xl border border-cyan-100 bg-cyan-50/80 px-4 py-3"><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-700">Strengths</p><p className="mt-1 text-sm font-bold text-cyan-950">{character.strengths.join(" · ")}</p></div><div className="rounded-xl border border-orange-100 bg-orange-50/80 px-4 py-3"><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-700">Growth area</p><p className="mt-1 text-sm font-bold text-orange-950">{character.weakness}</p></div></div>
      <p className="mt-3 text-[11px] leading-5 text-slate-400">預覽模式：高中資料匯入並完成驗證後，將依畢業生人數進行加權抽選。</p>
    </div>
  </article>;
}

export default function SimulatorPage() {
  const [character, setCharacter] = useState<CharacterCard | null>(null);
  return <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#e5f6f3,_transparent_42%),linear-gradient(135deg,#f7fbfc_0%,#eef4f7_100%)] px-4 py-6 md:flex md:items-center md:px-8 md:py-8"><div className="mx-auto w-full max-w-5xl">
    {!character ? <section className="rounded-[2rem] border border-white/80 bg-white/80 p-8 text-center shadow-[0_24px_70px_rgba(31,64,81,0.1)] backdrop-blur md:p-14"><p className="text-xs font-bold uppercase tracking-[0.24em] text-teal-700">Phase 1 · Character generator</p><h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-5xl">你的大學人生，從這張卡開始</h1><p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600">高中、校排、家庭背景與潛力會一起組成你的起點。生成角色後，你才會看到下一步的升學選擇。</p><button onClick={() => setCharacter(generateCharacterCard())} className="mt-8 rounded-full bg-slate-900 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 hover:bg-teal-800">生成我的角色卡</button></section> : <><CharacterCardView character={character} /><div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:justify-end"><button onClick={() => setCharacter(generateCharacterCard())} className="rounded-full border border-slate-300 bg-white/80 px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:border-teal-500 hover:text-teal-700">重新生成</button><button disabled className="cursor-not-allowed rounded-full bg-slate-200 px-5 py-2.5 text-sm font-bold text-slate-400">進入升學選擇（下一階段）</button></div></>}
  </div></main>;
}
