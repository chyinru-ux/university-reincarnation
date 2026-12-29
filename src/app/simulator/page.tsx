"use client";

import { useState } from "react";
import { generateCharacterCard } from "@/modules/character";
import type { CharacterCard } from "@/modules/character";

function toStars(value: number) {
  return Math.max(1, Math.min(5, Math.round(value / 20)));
}

function StarRating({ label, value }: { label: string; value: number }) {
  const stars = toStars(value);
  return <div className="rounded-xl border border-[#d9d2c5] bg-[#fbfaf6] px-3 py-2.5"><p className="text-[10px] font-bold tracking-[0.16em] text-[#81796c]">{label}</p><div className="mt-1 flex items-center gap-0.5" aria-label={`${label}${stars}顆星`}><span className="text-lg leading-none tracking-tight text-[#b47742]">{[0, 1, 2, 3, 4].map((index) => <span key={index} className={index < stars ? "text-[#b47742]" : "text-[#d8d1c5]"}>★</span>)}</span><span className="ml-1 text-xs text-[#81796c]">{stars}/5</span></div></div>;
}

function Info({ label, value }: { label: string; value: string | number }) {
  return <div className="rounded-xl border border-[#d9d2c5] bg-[#fbfaf6] px-3 py-2.5"><p className="text-[10px] font-bold tracking-[0.16em] text-[#81796c]">{label}</p><p className="mt-1 truncate text-sm font-semibold text-[#273633]">{value}</p></div>;
}

function CharacterCardView({ character }: { character: CharacterCard }) {
  return <article className="overflow-hidden rounded-[1.4rem] border border-[#d8d0c3] bg-[#f8f6f0] shadow-[0_18px_45px_rgba(63,55,42,0.12)]">
    <header className="bg-[#2d4b45] px-5 py-4 text-[#f8f3e8] md:px-7 md:py-5"><div className="flex items-center justify-between"><div><p className="font-serif text-lg tracking-wide">大學生學系轉生模擬器</p><p className="mt-0.5 text-[10px] tracking-[0.22em] text-[#d6d8c9]">CHARACTER PROFILE · PREVIEW</p></div><span className="font-mono text-[11px] text-[#d6d8c9]">{character.id}</span></div><div className="mt-5"><p className="text-xs text-[#d6d8c9]">角色姓名</p><h2 className="mt-1 font-serif text-4xl tracking-tight md:text-5xl">{character.name}</h2></div></header>
    <div className="p-4 md:p-5"><p className="font-serif text-base leading-7 text-[#4d514b]">{character.narrative}</p><div className="my-4 h-px bg-[#d9d2c5]" />
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"><Info label="居住地區" value={character.region} /><Info label="家庭背景" value={character.family.label} /><StarRating label="家庭資源" value={character.family.resources} /><StarRating label="初始壓力" value={character.family.pressure} /><Info label="就讀高中" value={character.highSchool} /><Info label="校排" value={`前 ${character.rankPercentile}%`} /><StarRating label="潛力指數" value={character.potential} /><Info label="資料狀態" value="待驗證" /></div>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2"><div className="rounded-xl border border-[#cdd8d0] bg-[#edf2ec] px-4 py-3"><p className="text-[10px] font-bold tracking-[0.16em] text-[#527064]">強項</p><p className="mt-1 font-serif text-base font-bold text-[#2d4b45]">{character.strengths.join(" ・ ")}</p></div><div className="rounded-xl border border-[#e2d4c1] bg-[#f5eee4] px-4 py-3"><p className="text-[10px] font-bold tracking-[0.16em] text-[#9a6e46]">待成長</p><p className="mt-1 font-serif text-base font-bold text-[#644b36]">{character.weakness}</p></div></div>
      <p className="mt-3 text-[11px] leading-5 text-[#81796c]">預覽模式：高中資料匯入並完成驗證後，將依畢業生人數進行加權抽選。</p>
    </div>
  </article>;
}

export default function SimulatorPage() {
  const [character, setCharacter] = useState<CharacterCard | null>(null);
  return <main className="min-h-screen bg-[#eeeae1] px-4 py-6 md:flex md:items-center md:px-8 md:py-8"><div className="mx-auto w-full max-w-5xl">
    {!character ? <section className="rounded-[1.4rem] border border-[#d8d0c3] bg-[#f8f6f0] p-8 text-center shadow-[0_18px_45px_rgba(63,55,42,0.08)] md:p-14"><p className="text-xs font-bold tracking-[0.24em] text-[#527064]">PHASE 1 · CHARACTER GENERATOR</p><h1 className="mt-4 font-serif text-4xl tracking-tight text-[#273633] md:text-5xl">你的大學人生，從這張卡開始</h1><p className="mx-auto mt-4 max-w-xl font-serif text-base leading-7 text-[#62645d]">高中、校排、家庭背景與潛力會一起組成你的起點。生成角色後，你才會看到下一步的升學選擇。</p><button onClick={() => setCharacter(generateCharacterCard())} className="mt-8 rounded-full bg-[#2d4b45] px-7 py-3.5 font-serif text-sm font-bold text-[#f8f3e8] transition hover:bg-[#3d625a]">生成我的角色卡</button></section> : <><CharacterCardView character={character} /><div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:justify-end"><button onClick={() => setCharacter(generateCharacterCard())} className="rounded-full border border-[#c8c0b3] bg-[#f8f6f0] px-5 py-2.5 font-serif text-sm font-bold text-[#4d514b] transition hover:border-[#527064] hover:text-[#2d4b45]">重新生成</button><button disabled className="cursor-not-allowed rounded-full bg-[#d8d4cb] px-5 py-2.5 font-serif text-sm font-bold text-[#8a867e]">進入升學選擇（下一階段）</button></div></>}
  </div></main>;
}
