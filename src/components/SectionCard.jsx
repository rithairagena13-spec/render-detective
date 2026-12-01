export default function SectionCard({
  title,
  description,
  children,
  darkTheme = false,
}) {
  return (
    <section
      className={`rounded-2xl border p-6 shadow-sm transition-colors duration-300 ${
        darkTheme
          ? "border-slate-700 bg-slate-800"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="mb-5">
        <h2
          className={`text-xl font-bold ${
            darkTheme ? "text-white" : "text-slate-900"
          }`}
        >
          {title}
        </h2>

        <p
          className={`mt-2 text-sm leading-6 ${
            darkTheme ? "text-slate-400" : "text-slate-500"
          }`}
        >
          {description}
        </p>
      </div>

      {children}
    </section>
  );
}