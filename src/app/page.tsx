import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen px-6 py-16">
      <section className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-sm md:p-14">
        <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-accent">UNIVERSITY REINCARNATION SIMULATOR</p>
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">大學生學系轉生模擬器</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">從高中、校排與興趣開始，走過四年大學生活，成為不同版本的自己。</p>
        <Link href="/simulator" className="mt-10 inline-flex rounded-full bg-ink px-6 py-3 font-semibold text-white transition hover:opacity-90">開始轉生</Link>
      </section>
    </main>
  );
}
