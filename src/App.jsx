
import { useState } from "react";
import Header from "./components/Header";
import SectionCard from "./components/SectionCard";
import RenderCounter from "./components/RenderCounter";
import StatePreservation from "./components/StatePreservation";
import ContactDirectory from "./components/ContactDirectory";
import RenderLogger from "./components/RenderLogger";

export default function App() {
  const [darkTheme, setDarkTheme] = useState(false);

  return (
    <main
      className={`min-h-screen px-5 py-10 transition-colors ${
        darkTheme ? "bg-slate-900" : "bg-slate-50"
      }`}
    >
      <RenderLogger name="App" />

      <div className="mx-auto max-w-6xl">
        <Header
          darkTheme={darkTheme}
          onToggleTheme={() =>
            setDarkTheme((previous) => !previous)
          }
        />

        <div className="space-y-8">
          <SectionCard
            title="1. Parent and Child Rendering"
            description="Observe how a parent's state update causes its child to render again."
          >
            <RenderCounter />
          </SectionCard>

          <SectionCard
            title="2. State Preservation and Resetting"
            description="Discover how React uses component position and keys to preserve or reset state."
          >
            <StatePreservation />
          </SectionCard>

          <SectionCard
            title="3. Contact Directory"
            description="Search contacts, manage favorites, and observe memoization."
          >
            <ContactDirectory />
          </SectionCard>
        </div>

        <footer
          className={`mt-10 text-center text-sm ${
            darkTheme ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Built with React · useState · useMemo · useCallback · memo
        </footer>
      </div>
    </main>
  );
}
