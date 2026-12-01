
import { useCallback, useMemo, useState } from "react";
import contactsData from "../data/contacts";
import ContactList from "./ContactList";

export default function ContactDirectory() {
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

      const matchesFavorites =
        !showFavorites || contact.favorite;

      return matchesSearch && matchesFavorites;
    });
  }, [contacts, searchTerm, showFavorites]);

  const favoriteCount = contacts.filter(
    (contact) => contact.favorite
  ).length;

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-3">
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

        <span>{favoriteCount} favorites</span>
      </div>

      <ContactList
        contacts={filteredContacts}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  );
}
