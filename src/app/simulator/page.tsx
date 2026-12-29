"use client";

import { useState } from "react";
import { generateCharacterCard } from "@/modules/character";
import type { CharacterCard } from "@/modules/character";

function Info({ label, value }: { label: string; value: string | number }) {
  return <div><p className="text-xs font-semibold tracking-wider text-slate-500">{label}</p><p className="mt-1 font-semibold text-ink">{value}</p></div>;
}

function CharacterCardView({ character }: { character: CharacterCard }) {
  return <article className="overflow-hidden rounded-3xl border border-slate-200 bg-[#fbfcfc] shadow-xl">
    <header className="flex items-center justify-between bg-[#941d42] px-6 py-5 text-white md:px-10"><h1 className="text-2xl font-bold tracking-wide">出生登記</h1><span className="font-mono text-sm">No. {character.id}</span></header>
    <div className="p-6 md:p-10"><p className="text-sm font-semibold text-slate-500">姓名</p><h2 className="mt-2 text-5xl font-black tracking-tight text-[#14212b] md:text-7xl">{character.name}</h2>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">{character.narrative}</p><div className="my-8 border-t border-dashed border-slate-300" />
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4"><Info label="居住地區" value={character.region} /><Info label="家庭背景" value={character.family.label} /><Info label="家庭資源" value={`${character.family.resources}/100`} /><Info label="初始壓力" value={`${character.family.pressure}/100`} /><Info label="就讀高中" value={character.highSchool} /><Info label="校排" value={`前 ${character.rankPercentile}%`} /><Info label="潛力指數" value={`${character.potential}/100`} /><Info label="資料狀態" value="高中資料待驗證" /></div>
      <div className="mt-8 grid gap-4 md:grid-cols-2"><div className="rounded-2xl bg-emerald-50 p-5"><p className="text-xs font-semibold text-emerald-700">強項</p><p className="mt-2 text-xl font-bold text-emerald-950">{character.strengths.join(" ・ ")}</p></div><div className="rounded-2xl bg-amber-50 p-5"><p className="text-xs font-semibold text-amber-700">目前弱項</p><p className="mt-2 text-xl font-bold text-amber-950">{character.weakness}</p></div></div>
      <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">目前為角色卡預覽版。正式接入高中資料後，系統會依已驗證的畢業生人數進行高中加權抽選。</div>
    </div>
  </article>;
}

export default function SimulatorPage() {
  const [character, setCharacter] = useState<CharacterCard | null>(null);
  return <main className="min-h-screen px-4 py-10 md:px-8 md:py-16"><div className="mx-auto max-w-6xl">
    {!character ? <section className="rounded-3xl bg-white p-8 text-center shadow-sm md:p-16"><p className="text-sm font-semibold tracking-[0.2em] text-accent">PHASE 1 · CHARACTER GENERATOR</p><h1 className="mt-4 text-4xl font-black md:text-6xl">你的大學人生，從這張卡開始</h1><p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">高中、校排、家庭背景與潛力會一起組成你的起點。生成角色後，你才會看到下一步的升學選擇。</p><button onClick={() => setCharacter(generateCharacterCard())} className="mt-10 rounded-full bg-ink px-8 py-4 text-lg font-bold text-white transition hover:opacity-90">生成我的角色卡</button></section> : <><CharacterCardView character={character} /><div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end"><button onClick={() => setCharacter(generateCharacterCard())} className="rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-ink">重新生成</button><button disabled className="cursor-not-allowed rounded-full bg-slate-300 px-6 py-3 font-semibold text-slate-600">進入升學選擇（下一階段）</button></div></>}
  </div></main>;
}
