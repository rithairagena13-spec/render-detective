
import ThemeToggle from "./ThemeToggle";

export default function Header({ darkTheme, onToggleTheme }) {
  return (
    <header className="mb-10 flex flex-wrap items-center justify-between gap-6 border-b border-slate-200 pb-8">
      <div>
        <h1
          className={`text-4xl font-bold tracking-tight ${
            darkTheme ? "text-white" : "text-slate-900"
          }`}
        >
          Render Detective
        </h1>

        <p
          className={`mt-3 max-w-xl text-sm leading-6 ${
            darkTheme ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Explore React rendering behavior, component identity,
          state preservation, and performance optimization.
        </p>
      </div>

      <ThemeToggle
        darkTheme={darkTheme}
        onToggle={onToggleTheme}
      />
    </header>
  );
}
