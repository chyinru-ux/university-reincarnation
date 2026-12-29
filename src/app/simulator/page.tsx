"use client";

import { useState } from "react";
import { drawRankPercentile, rankLabel } from "@/modules/ranking";

export default function SimulatorPage() {
  const [rank, setRank] = useState<number | null>(null);
  return (
    <main className="min-h-screen px-6 py-16"><div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold text-accent">PHASE 0 PLAYGROUND</p><h1 className="mt-2 text-3xl font-bold">校排抽選原型</h1>
      <p className="mt-4 text-slate-600">目前先驗證遊戲流程與模組邊界；真實高中、招生與科系資料將在資料驗證後加入。</p>
      <button onClick={() => setRank(drawRankPercentile())} className="mt-8 rounded-full bg-ink px-6 py-3 font-semibold text-white">抽出我的校排</button>
      {rank !== null && <div className="mt-8 rounded-2xl bg-mist p-6"><p className="text-sm text-slate-500">你的校排</p><p className="mt-1 text-5xl font-bold">前 {rank}%</p><p className="mt-2 text-accent">{rankLabel(rank)}</p></div>}
    </div></main>
  );
}
