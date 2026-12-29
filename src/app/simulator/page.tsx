"use client";

import { useEffect, useState } from "react";
import { generateAdmissionOptions } from "@/modules/admission";
import { fetchRemoteAdmissionOptions } from "@/modules/admission/remote";
import type { AdmissionOption } from "@/modules/admission";
import { generateCharacterCard } from "@/modules/character";
import type { CharacterCard } from "@/modules/character";
import { canStartSpecialRoute, previewLifeEvents, specialRoutes } from "@/modules/life-events";
import type { LifeStats } from "@/modules/life-events";

type Stage = "character" | "admission" | "life";

function Stars({ label, value }: { label: string; value: number }) {
  const stars = Math.max(1, Math.min(5, Math.round(value / 20)));
  return <div className="rounded-xl border border-[#d9d2c5] bg-[#fbfaf6] px-3 py-2.5"><p className="text-[10px] font-bold tracking-[0.16em] text-[#81796c]">{label}</p><div className="mt-1 text-lg leading-none" aria-label={`${label}${stars}顆星`}>{[0, 1, 2, 3, 4].map((index) => <span key={index} className={index < stars ? "text-[#b47742]" : "text-[#d8d1c5]"}>★</span>)}<span className="ml-1 text-xs text-[#81796c]">{stars}/5</span></div></div>;
}

function Info({ label, value }: { label: string; value: string | number }) { return <div className="rounded-xl border border-[#d9d2c5] bg-[#fbfaf6] px-3 py-2.5"><p className="text-[10px] font-bold tracking-[0.16em] text-[#81796c]">{label}</p><p className="mt-1 truncate text-sm font-semibold text-[#273633]">{value}</p></div>; }

function CharacterCardView({ character }: { character: CharacterCard }) {
  return <article className="overflow-hidden rounded-[1.4rem] border border-[#d8d0c3] bg-[#f8f6f0] shadow-[0_18px_45px_rgba(63,55,42,0.12)]"><header className="bg-[#2d4b45] px-5 py-4 text-[#f8f3e8] md:px-7 md:py-5"><div className="flex items-center justify-between"><p className="font-display text-lg tracking-wide">大學生學系轉生模擬器</p><span className="font-mono text-[11px] text-[#d6d8c9]">{character.id}</span></div><div className="mt-5"><p className="text-xs text-[#d6d8c9]">角色姓名</p><h2 className="font-display mt-1 text-5xl tracking-tight md:text-6xl">{character.name}</h2></div></header><div className="p-4 md:p-5"><p className="font-display text-lg leading-8 text-[#4d514b]">{character.narrative}</p><div className="my-4 h-px bg-[#d9d2c5]" /><div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3"><Info label="居住地區" value={character.region} /><Stars label="家庭資源" value={character.family.resources} /><Stars label="初始壓力" value={character.family.pressure} /><Info label="就讀高中" value={character.highSchool} /><Info label="校排" value={`前 ${character.rankPercentile}%`} /><Stars label="潛力指數" value={character.potential} /></div><div className="mt-3 grid gap-2.5 sm:grid-cols-2"><div className="rounded-xl border border-[#cdd8d0] bg-[#edf2ec] px-4 py-3"><p className="text-[10px] font-bold tracking-[0.16em] text-[#527064]">強項</p><p className="font-display mt-1 text-lg font-bold text-[#2d4b45]">{character.strengths.join(" ・ ")}</p></div><div className="rounded-xl border border-[#e2d4c1] bg-[#f5eee4] px-4 py-3"><p className="text-[10px] font-bold tracking-[0.16em] text-[#9a6e46]">待成長</p><p className="font-display mt-1 text-lg font-bold text-[#644b36]">{character.weakness}</p></div></div></div></article>;
}

function AdmissionView({ options, onSelect }: { options: AdmissionOption[]; onSelect: (option: AdmissionOption) => void }) {
  return <section><div className="mb-5"><p className="text-xs font-bold tracking-[0.24em] text-[#527064]">PHASE 2 · ADMISSION OPTIONS</p><h1 className="font-display mt-2 text-3xl tracking-tight text-[#273633] md:text-4xl">接下來，你想去哪裡？</h1><p className="font-display mt-2 text-base leading-7 text-[#62645d]">依角色校排與潛力，從官方分發資料整理出三條路線：穩健、匹配與挑戰。</p></div><div className="grid gap-3 md:grid-cols-3">{options.map((option) => <button key={option.id} onClick={() => onSelect(option)} className="group rounded-[1.2rem] border border-[#d8d0c3] bg-[#f8f6f0] p-5 text-left shadow-[0_12px_30px_rgba(63,55,42,0.07)] transition hover:-translate-y-0.5 hover:border-[#527064]"><div className="flex items-center justify-between"><span className="rounded-full bg-[#e5eee8] px-3 py-1 text-xs font-bold text-[#527064]">{option.category}選項</span><span className="text-xs font-bold text-[#527064]">已蒐集</span></div><h2 className="font-display mt-4 text-xl text-[#273633]">{option.universityName}</h2><p className="mt-1 text-base text-[#4d514b]">{option.departmentName}</p><p className="mt-3 text-xs text-[#81796c]">{option.channel}</p><p className="font-display mt-3 text-base leading-7 text-[#62645d]">{option.description}</p><div className="mt-4 flex items-center justify-between border-t border-[#e1dbd0] pt-3 text-xs text-[#81796c]"><span>契合度 {option.fitScore}/100</span><span>挑戰 {"★".repeat(option.difficulty)}{"☆".repeat(5 - option.difficulty)}</span></div></button>)}</div></section>;
}

function StatBar({ label, value }: { label: string; value: number }) { return <div><div className="flex justify-between text-xs"><span>{label}</span><span>{value}</span></div><div className="mt-1 h-2 rounded-full bg-[#ded9cf]"><div className="h-2 rounded-full bg-[#527064]" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div></div>; }

function getGraduationOutcome(stats: LifeStats) {
  if (stats.academic >= 78 && stats.experience >= 58) return { title: "拿到研究所與海外交換的門票", description: "你在畢業後進入相關領域研究所，並申請到一學期的海外交換。課堂之外，你開始把好奇心變成更專業的能力。", label: "升學・出國" };
  if (stats.experience >= 68 && stats.social >= 58) return { title: "進入喜歡的團隊工作", description: "你靠著實習、社團與朋友介紹，畢業後進入一間願意讓新人嘗試的公司，從第一份工作慢慢摸索自己的位置。", label: "就業・累積經驗" };
  if (stats.wealth >= 68 && stats.experience >= 48) return { title: "先工作，再計畫下一站", description: "你選擇先進入職場，讓自己有穩定的收入與更清楚的方向。幾年後，你仍保留回學校或出國進修的可能。", label: "就業・保留選擇" };
  if (stats.stress >= 72) return { title: "給自己一段重新整理的時間", description: "畢業後你沒有急著把人生塞進標準答案，而是先短暫休息、旅行或準備考試，慢慢找回自己真正想走的方向。", label: "休息・重新出發" };
  return { title: "帶著一身故事走進下一站", description: "你找到一份能養活自己、也還有成長空間的工作。未來不一定一次就決定，但你已經比四年前更知道如何做選擇。", label: "就業・探索未來" };
}

function buildEventOrder() {
  const preferred = ["family-call", "new-seatmate", "cafeteria", "club-notice", "orientation", "library-seat", "laundry", "rainy-bike", "crush", "mentor", "language-class", "concert", "part-time", "old-friend", "food-delivery", "final-project", "nightlife", "presentation", "internship", "last-summer", "graduation-photo", "thesis", "health-check", "smoke-break"];
  const preferredEvents = preferred.map((id) => previewLifeEvents.findIndex((event) => event.id === id)).filter((index) => index >= 0);
  const remaining = previewLifeEvents.map((_, index) => index).filter((index) => !preferredEvents.includes(index));
  return [...preferredEvents, ...remaining];
}

function getSpecialRouteResult(routeId: string, option: AdmissionOption, stats: LifeStats) {
  if (routeId === "retake") {
    const school = stats.academic >= 75 ? "國立政治大學" : stats.academic >= 58 ? "國立中正大學" : "逢甲大學";
    return { message: `你用一年重新準備考試，最後錄取${school}的${option.departmentName}相關學系。這次不是回到原點，而是帶著更清楚的目標重新出發。`, nextOption: { ...option, universityName: school, id: `${option.id}-retake` } };
  }
  if (routeId === "transfer") {
    const department = stats.experience >= 60 ? "傳播與設計相關學系" : "資訊管理相關學系";
    return { message: `你完成校內審查與補修後，轉入${option.universityName}的${department}。原本累積的學分沒有全部消失，反而成為你跨領域的底子。`, nextOption: { ...option, departmentName: department, id: `${option.id}-transfer` } };
  }
  if (routeId === "double-major") return { message: `你通過雙主修門檻，保留${option.departmentName}主修，另外完成一套商業與資料分析訓練。畢業時，你拿著兩條可以交會的專業路線。` };
  return { message: "你休學一學期，到花蓮與臺北之間做短期工作、整理生活，也重新準備下一步。回到校園後，你比以前更知道什麼事情值得投入。" };
}

function LifeView({ option, onRestart }: { option: AdmissionOption; onRestart: () => void }) {
  const [currentOption, setCurrentOption] = useState(option);
  const [eventIndex, setEventIndex] = useState(0);
  const [eventOrder] = useState(buildEventOrder);
  const [turn, setTurn] = useState(0);
  const [speed, setSpeed] = useState<0.5 | 1 | 2>(1);
  const [finished, setFinished] = useState(false);
  const [completedRoutes, setCompletedRoutes] = useState<string[]>([]);
  const [stats, setStats] = useState<LifeStats>({ academic: 50, social: 45, experience: 20, wealth: 40, stress: 25 });
  const [routeMessage, setRouteMessage] = useState<string | null>(null);
  const event = previewLifeEvents[eventOrder[eventIndex % eventOrder.length]];
  const totalScenes = 24;
  const year = Math.floor(turn / 6) + 1;
  const semester = Math.floor((turn % 6) / 3) + 1;
  const progress = Math.round(((turn + 1) / totalScenes) * 100);
  const progressTarget = event.choices.length === 0 ? Math.min(100, Math.round(((turn + 2) / totalScenes) * 100)) : progress;
  const outcome = getGraduationOutcome(stats);
  const applyEffects = (effects: Partial<LifeStats>) => setStats((current) => ({ ...current, ...Object.fromEntries(Object.entries(effects).map(([key, value]) => [key, Math.max(0, Math.min(100, current[key as keyof LifeStats] + (value ?? 0)))])) }));
  const advance = (effects: Partial<LifeStats> = {}) => { applyEffects(effects); if (turn >= totalScenes - 1) { setFinished(true); return; } setTurn((current) => current + 1); setEventIndex((current) => (current + 1) % eventOrder.length); setRouteMessage(null); };
  const choose = (effects: Partial<LifeStats>) => advance(effects);
  const startRoute = (routeId: string) => { const route = specialRoutes.find((item) => item.id === routeId); if (!route || completedRoutes.includes(routeId) || !canStartSpecialRoute(route, stats)) return; const result = getSpecialRouteResult(routeId, currentOption, stats); applyEffects(route.effects); setCurrentOption(result.nextOption ?? currentOption); setCompletedRoutes((current) => [...current, routeId]); setRouteMessage(`${route.name}：${result.message}`); };
  useEffect(() => {
    if (finished || event.choices.length > 0) return;
    const timer = window.setTimeout(() => advance(event.automaticEffects), 4000 / speed);
    return () => window.clearTimeout(timer);
  }, [eventIndex, finished, speed, turn]);
  if (finished) return <section className="rounded-[1.4rem] border border-[#d8d0c3] bg-[#f8f6f0] p-8 text-center shadow-[0_18px_45px_rgba(63,55,42,0.08)] md:p-14"><p className="text-xs font-bold tracking-[0.24em] text-[#527064]">PHASE 4 · {outcome.label}</p><h1 className="font-display mt-4 text-4xl text-[#273633]">{outcome.title}</h1><p className="font-display mx-auto mt-4 max-w-xl text-lg leading-8 text-[#62645d]">{outcome.description}</p><div className="mx-auto mt-7 grid max-w-xl grid-cols-2 gap-3 text-left sm:grid-cols-5"><StatBar label="學業" value={stats.academic} /><StatBar label="社交" value={stats.social} /><StatBar label="經驗" value={stats.experience} /><StatBar label="財務" value={stats.wealth} /><StatBar label="壓力" value={stats.stress} /></div><button onClick={onRestart} className="font-display mt-8 rounded-full bg-[#2d4b45] px-6 py-3 text-base text-[#f8f3e8]">開始新身分</button></section>;
  return <section><div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="text-xs font-bold tracking-[0.24em] text-[#527064]">PHASE 3 · UNIVERSITY LIFE</p><h1 className="font-display mt-2 text-3xl text-[#273633]">{currentOption.departmentName}</h1><p className="mt-1 text-sm">{currentOption.universityName} · 大{year} · 第{semester}學期 · 生活片段 {turn + 1}/24</p></div><div className="flex items-center gap-2"><span className="text-xs text-[#81796c]">速度</span>{([0.5, 1, 2] as const).map((value) => <button key={value} onClick={() => setSpeed(value)} className={`rounded-full border px-3 py-1 text-xs ${speed === value ? "border-[#2d4b45] bg-[#2d4b45] text-[#f8f3e8]" : "border-[#c8c0b3] bg-[#f8f6f0]"}`}>{value}x</button>)}<button onClick={onRestart} className="font-display ml-2 rounded-full border border-[#c8c0b3] bg-[#f8f6f0] px-4 py-2 text-sm">重新開始</button></div></div><div className="mb-5 rounded-xl border border-[#d8d0c3] bg-[#f8f6f0] px-4 py-3"><div className="mb-2 flex items-center justify-between text-xs text-[#62645d]"><span>大學四年進度</span><span>第 {turn + 1} / 24 段 · {progress}%</span></div><div className="h-2.5 overflow-hidden rounded-full bg-[#ded9cf]"><div className="h-full rounded-full bg-[#527064] transition-[width]" style={{ width: `${progressTarget}%`, transitionDuration: event.choices.length === 0 ? `${4000 / speed}ms` : "0ms" }} /></div><div className="mt-2 grid grid-cols-4 text-[10px] text-[#81796c]"><span className={year >= 1 ? "font-bold text-[#527064]" : ""}>大一</span><span className={year >= 2 ? "font-bold text-[#527064]" : ""}>大二</span><span className={year >= 3 ? "font-bold text-[#527064]" : ""}>大三</span><span className={year >= 4 ? "text-right font-bold text-[#527064]" : "text-right"}>大四</span></div></div><div className="grid gap-4 lg:grid-cols-[1fr_280px]"><article className="rounded-[1.2rem] border border-[#d8d0c3] bg-[#f8f6f0] p-5 shadow-[0_12px_30px_rgba(63,55,42,0.07)]"><p className="text-xs text-[#9a6e46]">{event.category}</p><h2 className="font-display mt-2 text-2xl text-[#273633]">{event.title}</h2><p className="font-display mt-3 text-base leading-7 text-[#62645d]">{event.description}</p>{event.choices.length > 0 ? <div className="mt-5 grid gap-3">{event.choices.map((choice) => <button key={choice.id} onClick={() => choose(choice.effects)} className="rounded-xl border border-[#d8d0c3] bg-[#fbfaf6] p-4 text-left transition hover:border-[#527064]"><p className="font-display text-lg">{choice.text}</p><p className="mt-1 text-sm text-[#62645d]">{choice.description}</p></button>)}</div> : <p className="mt-5 text-sm text-[#81796c]">這段日子會在幾秒後繼續往前。</p>}<div className="mt-5 border-t border-[#e1dbd0] pt-4"><p className="text-xs text-[#81796c]">特殊經歷</p><div className="mt-2 grid gap-2 sm:grid-cols-2">{specialRoutes.map((route) => { const completed = completedRoutes.includes(route.id); const available = !completed && canStartSpecialRoute(route, stats); return <button key={route.id} disabled={!available} onClick={() => startRoute(route.id)} className={`rounded-xl border p-3 text-left ${available ? "border-[#d8d0c3] bg-[#fbfaf6] hover:border-[#527064]" : "border-[#e5e0d7] bg-[#eeeae1] opacity-60"}`}><p className="font-display text-base">{route.name}{completed ? " ✓ 已完成" : ""}</p><p className="mt-1 text-xs text-[#62645d]">{route.summary}</p><p className="mt-1 text-[10px] text-[#81796c]">條件：{route.requirement}</p></button>; })}</div>{routeMessage && <p className="mt-3 rounded-lg bg-[#f5eee4] p-3 text-sm text-[#644b36]">{routeMessage}</p>}</div></article><aside className="rounded-[1.2rem] border border-[#d8d0c3] bg-[#f8f6f0] p-5"><h2 className="font-display text-xl">目前狀態</h2><div className="mt-4 space-y-4"><StatBar label="學業" value={stats.academic} /><StatBar label="社交" value={stats.social} /><StatBar label="經驗" value={stats.experience} /><StatBar label="財務" value={stats.wealth} /><StatBar label="壓力" value={stats.stress} /></div></aside></div></section>;
}

export default function SimulatorPage() {
  const [stage, setStage] = useState<Stage>("character");
  const [character, setCharacter] = useState<CharacterCard | null>(null);
  const [options, setOptions] = useState<AdmissionOption[]>([]);
  const [selected, setSelected] = useState<AdmissionOption | null>(null);
  const createCharacter = () => { setSelected(null); setOptions([]); setCharacter(generateCharacterCard()); setStage("character"); };
  const openAdmission = async () => { if (!character) return; const localOptions = generateAdmissionOptions(character); setOptions(localOptions); setStage("admission"); const remoteOptions = await fetchRemoteAdmissionOptions(character); if (remoteOptions) setOptions(remoteOptions); };
  return <main className="min-h-screen bg-[#eeeae1] px-4 py-6 font-bold md:flex md:items-center md:px-8 md:py-8"><div className="mx-auto w-full max-w-5xl">{stage === "life" && selected ? <LifeView option={selected} onRestart={createCharacter} /> : stage === "admission" && !selected ? <AdmissionView options={options} onSelect={(option) => { setSelected(option); setStage("life"); }} /> : !character ? <section className="rounded-[1.4rem] border border-[#d8d0c3] bg-[#f8f6f0] p-8 text-center shadow-[0_18px_45px_rgba(63,55,42,0.08)] md:p-14"><p className="text-xs tracking-[0.24em] text-[#527064]">PHASE 1 · CHARACTER GENERATOR</p><h1 className="font-display mt-4 text-4xl tracking-tight text-[#273633] md:text-5xl">你的大學人生，從這張卡開始</h1><p className="font-display mx-auto mt-4 max-w-xl text-lg leading-8 text-[#62645d]">高中、校排、家庭背景與潛力會一起組成你的起點。生成角色後，你才會看到下一步的升學選擇。</p><button onClick={createCharacter} className="font-display mt-8 rounded-full bg-[#2d4b45] px-7 py-3.5 text-base text-[#f8f3e8] transition hover:bg-[#3d625a]">開始新身分</button></section> : selected ? <section className="rounded-[1.4rem] border border-[#d8d0c3] bg-[#f8f6f0] p-8 text-center shadow-[0_18px_45px_rgba(63,55,42,0.08)] md:p-14"><p className="text-xs tracking-[0.24em] text-[#527064]">ADMISSION SELECTED</p><h1 className="font-display mt-4 text-3xl text-[#273633]">你選擇了 {selected.departmentName}</h1><p className="font-display mt-3 text-lg text-[#62645d]">準備好開始你的大學生活了嗎？</p><button onClick={() => setStage("life")} className="font-display mt-7 rounded-full bg-[#2d4b45] px-6 py-3 text-base text-[#f8f3e8]">開始大學生活</button><button onClick={() => setStage("admission")} className="font-display ml-3 mt-7 rounded-full border border-[#c8c0b3] px-6 py-3 text-base">返回選擇</button></section> : <><CharacterCardView character={character} /><div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:justify-end"><button onClick={createCharacter} className="font-display rounded-full border border-[#c8c0b3] bg-[#f8f6f0] px-5 py-2.5 text-base text-[#4d514b]">重新生成</button><button onClick={openAdmission} className="font-display rounded-full bg-[#2d4b45] px-5 py-2.5 text-base text-[#f8f3e8]">進入升學選擇</button></div></>}</div></main>;
}
