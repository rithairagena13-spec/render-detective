
import { useCallback, useMemo, useState } from "react";
import contactsData from "./data/contacts";
import SectionCard from "./components/SectionCard";
import RenderCounter from "./components/RenderCounter";
import StatePreservation from "./components/StatePreservation";
import ContactList from "./components/ContactList";
import RenderLogger from "./components/RenderLogger";

export default function App() {
  const [contacts, setContacts] = useState(contactsData);
  const [searchTerm, setSearchTerm] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);
  const [darkTheme, setDarkTheme] = useState(false);

  const toggleFavorite = useCallback((contactId) => {
    setContacts((previousContacts) =>
      previousContacts.map((contact) =>
        contact.id === contactId
          ? { ...contact, favorite: !contact.favorite }
          : contact
      )
    );
  }, []);

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const matchesSearch =
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.role.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesFavorites =
        !showFavorites || contact.favorite;

      return matchesSearch && matchesFavorites;
    });
  }, [contacts, searchTerm, showFavorites]);

  return (
    <main
      className={`min-h-screen px-5 py-10 transition-colors duration-300 ${
        darkTheme ? "bg-slate-900" : "bg-slate-50"
      }`}
    >
      <RenderLogger name="App" />

      <div className="mx-auto max-w-6xl">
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
              Explore React rendering, component identity,
              state preservation, and performance optimization.
            </p>
          </div>

          <button
            onClick={() => setDarkTheme((previous) => !previous)}
            className="rounded-xl bg-emerald-700 px-5 py-3 font-medium text-white hover:bg-emerald-800"
          >
            {darkTheme ? "☀ Light theme" : "🌙 Dark theme"}
          </button>
        </header>

        <div className="space-y-8">
          <SectionCard
            title="1. Parent and Child Rendering"
            description="Observe what happens when a parent component updates its state."
          >
            <RenderCounter />
          </SectionCard>

          <SectionCard
            title="2. State Preservation and Resetting"
            description="Discover how component keys determine whether React preserves or resets state."
          >
            <StatePreservation />
          </SectionCard>

          <SectionCard
            title="3. Contact Directory"
            description="Search contacts, filter favorites, and observe how memoization reduces unnecessary card renders."
          >
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by name, email, or role..."
                className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-600"
              />

              <button
                onClick={() => setShowFavorites(false)}
                className={`rounded-lg px-4 py-3 text-sm font-medium ${
                  !showFavorites
                    ? "bg-emerald-700 text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                All contacts
              </button>

              <button
                onClick={() => setShowFavorites(true)}
                className={`rounded-lg px-4 py-3 text-sm font-medium ${
                  showFavorites
                    ? "bg-emerald-700 text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                ★ Favorites
              </button>
            </div>

            <div className="mb-4 flex flex-wrap justify-between gap-2 text-sm text-slate-500">
              <span>
                Showing {filteredContacts.length} of {contacts.length} contacts
              </span>

              <span>
                {contacts.filter((contact) => contact.favorite).length} favorites
              </span>
            </div>

            <ContactList
              contacts={filteredContacts}
              onToggleFavorite={toggleFavorite}
            />
          </SectionCard>
        </div>

        <footer
          className={`mt-10 text-center text-sm ${
            darkTheme ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Built with React, useState, useMemo, useCallback, and memo.
        </footer>
      </div>
    </main>
  );
}
