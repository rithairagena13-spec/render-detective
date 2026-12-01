
import ContactCard from "./ContactCard";

export default function ContactList({ contacts, onToggleFavorite }) {
  if (contacts.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
        <h3 className="font-semibold text-slate-700">
          No contacts found
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          Try another search or check back later.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
