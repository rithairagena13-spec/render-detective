import { useCallback, useMemo, useState } from "react";
import contactsData from "../data/contacts";
import ContactList from "./ContactList";

export default function ContactDirectory({ darkTheme = false }) {
  const [contacts, setContacts] = useState(contactsData);
  const [searchTerm, setSearchTerm] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);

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
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        contact.name.toLowerCase().includes(search) ||
        contact.email.toLowerCase().includes(search) ||
        contact.role.toLowerCase().includes(search);

      const matchesFavorites = !showFavorites || contact.favorite;

      return matchesSearch && matchesFavorites;
    });
  }, [contacts, searchTerm, showFavorites]);

  const favoriteCount = contacts.filter(
    (contact) => contact.favorite
  ).length;

  const buttonStyle = (active) =>
    `rounded-lg px-4 py-3 text-sm font-medium transition ${
      active
        ? "bg-slate-800 text-white"
        : darkTheme
          ? "bg-slate-700 text-slate-200 hover:bg-slate-600"
          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
    }`;

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-3">
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search by name, email, or role..."
          className={`min-w-0 flex-1 rounded-xl border px-4 py-3 text-sm outline-none focus:border-blue-500 ${
            darkTheme
              ? "border-slate-600 bg-slate-700 text-white placeholder:text-slate-400"
              : "border-slate-300 bg-white text-slate-900"
          }`}
        />

        <button
          onClick={() => setShowFavorites(false)}
          className={buttonStyle(!showFavorites)}
        >
          All contacts
        </button>

        <button
          onClick={() => setShowFavorites(true)}
          className={buttonStyle(showFavorites)}
        >
          ★ Favorites
        </button>
      </div>

      <div
        className={`mb-4 flex flex-wrap justify-between gap-2 text-sm ${
          darkTheme ? "text-slate-400" : "text-slate-500"
        }`}
      >
        <span>
          Showing {filteredContacts.length} of {contacts.length} contacts
        </span>
        <span>{favoriteCount} favorites</span>
      </div>

      <ContactList
        contacts={filteredContacts}
        onToggleFavorite={toggleFavorite}
        darkTheme={darkTheme}
      />
    </div>
  );
}