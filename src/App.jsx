import { useState } from "react";
import Header from "./components/Header";
import SectionCard from "./components/SectionCard";
import RenderCounter from "./components/RenderCounter";
import StatePreservation from "./components/StatePreservation";
import ContactDirectory from "./components/ContactDirectory";
import RenderLogger from "./components/RenderLogger";

export default function App() {
  const [darkTheme, setDarkTheme] = useState(false);

  const handleToggleTheme = () => {
    setDarkTheme((previous) => !previous);
  };

  return (
    <main
      className={`min-h-screen px-5 py-10 transition-colors duration-300 ${
        darkTheme ? "bg-[#111827]" : "bg-[#F4F6F8]"
      }`}
    >
      <RenderLogger name="App" />

      <div className="mx-auto max-w-6xl">
        <Header
          darkTheme={darkTheme}
          onToggleTheme={handleToggleTheme}
        />

        <div className="space-y-7">
          <SectionCard
            title="Parent and Child Rendering"
            description="Observe how a parent's state update affects its child components."
            darkTheme={darkTheme}
          >
            <RenderCounter />
          </SectionCard>

          <SectionCard
            title="State Preservation and Resetting"
            description="Understand how component position and keys determine whether React preserves or resets state."
            darkTheme={darkTheme}
          >
            <StatePreservation />
          </SectionCard>

          <SectionCard
            title="Contact Directory"
            description="Manage contacts, search records, filter favorites, and explore memoization."
            darkTheme={darkTheme}
          >
            <ContactDirectory darkTheme={darkTheme} />
          </SectionCard>
        </div>

        <footer
          className={`mt-10 border-t pt-6 text-center text-sm ${
            darkTheme
              ? "border-slate-700 text-slate-400"
              : "border-slate-200 text-slate-500"
          }`}
        >
          Render Detective · Built with React
        </footer>
      </div>
    </main>
  );
}