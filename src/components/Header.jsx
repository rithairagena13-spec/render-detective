
import ThemeToggle from "./ThemeToggle";

export default function Header({ darkTheme, onToggleTheme }) {
  return (
    <header className="mb-10 flex flex-wrap items-center justify-between gap-5">
      <div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-emerald-500">
          Week 8 · Day 5
        </p>

        <h1
          className={`text-4xl font-bold ${
            darkTheme ? "text-white" : "text-slate-900"
          }`}
        >
          Render Detective
        </h1>

        <p
          className={`mt-3 max-w-xl ${
            darkTheme ? "text-slate-300" : "text-slate-600"
          }`}
        >
          Explore React rendering, component identity, state preservation,
          and performance optimization.
        </p>
      </div>

      <ThemeToggle
        darkTheme={darkTheme}
        onToggle={onToggleTheme}
      />
    </header>
  );
}
