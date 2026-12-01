export default function App() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-700">
            Week 8 · Day 5
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            Render Detective
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Explore how React renders, re-renders, preserves component state,
            and avoids unnecessary work.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Understanding React Rendering
          </h2>

          <p className="mt-3 text-slate-600">
            Your interactive rendering experiments will appear here.
          </p>
        </section>
      </div>
    </main>
  );
}