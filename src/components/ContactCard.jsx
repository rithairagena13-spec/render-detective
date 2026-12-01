import { memo } from "react";

const ContactCard = memo(function ContactCard({
  contact,
  onToggleFavorite,
  darkTheme = false,
}) {
  console.log(`${contact.name} card rendered`);

  return (
    <article
      className={`flex items-center justify-between gap-4 rounded-xl border p-4 transition-colors ${
        darkTheme
          ? "border-slate-700 bg-slate-800"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="min-w-0">
        <h3
          className={`truncate font-semibold ${
            darkTheme ? "text-white" : "text-slate-900"
          }`}
        >
          {contact.name}
        </h3>

        <p className={darkTheme ? "text-sm text-slate-400" : "text-sm text-slate-500"}>
          {contact.email}
        </p>

        <p className="mt-1 text-sm text-blue-600">
          {contact.role}
        </p>
      </div>

      <button
        onClick={() => onToggleFavorite(contact.id)}
        aria-label={
          contact.favorite
            ? `Remove ${contact.name} from favorites`
            : `Add ${contact.name} to favorites`
        }
        className={`shrink-0 rounded-lg px-3 py-2 text-sm font-medium ${
          contact.favorite
            ? "bg-amber-100 text-amber-800"
            : darkTheme
              ? "bg-slate-700 text-slate-200"
              : "bg-slate-100 text-slate-600"
        }`}
      >
        {contact.favorite ? "★ Favorite" : "☆ Add favorite"}
      </button>
    </article>
  );
});

export default ContactCard;