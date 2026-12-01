import ContactCard from "./ContactCard";

export default function ContactList({
  contacts,
  onToggleFavorite,
  darkTheme = false,
}) {
  if (contacts.length === 0) {
    return (
      <div
        className={`rounded-xl border border-dashed p-8 text-center ${
          darkTheme
            ? "border-slate-600 text-slate-300"
            : "border-slate-300 text-slate-700"
        }`}
      >
        <h3 className="font-semibold">No contacts found</h3>
        <p
          className={`mt-2 text-sm ${
            darkTheme ? "text-slate-400" : "text-slate-500"
          }`}
        >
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
          darkTheme={darkTheme}
        />
      ))}
    </div>
  );
}