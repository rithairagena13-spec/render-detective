
export default function ThemeToggle({ darkTheme, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="rounded-xl bg-emerald-700 px-5 py-3 font-medium text-white transition hover:bg-emerald-800"
    >
      {darkTheme ? "☀ Light theme" : "🌙 Dark theme"}
    </button>
  );
}
