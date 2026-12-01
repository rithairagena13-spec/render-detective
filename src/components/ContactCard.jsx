
import { memo } from "react";

const ContactCard = memo(function ContactCard({
  contact,
  onToggleFavorite,
}) {
  console.log(`${contact.name} card rendered`);

  return (
    <article className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">
      <div className="min-w-0">
        <h3 className="truncate font-semibold text-slate-900">
          {contact.name}
        </h3>

        <p className="text-sm text-slate-500">{contact.email}</p>
        <p className="mt-1 text-sm text-emerald-700">{contact.role}</p>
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
            : "bg-slate-100 text-slate-600"
        }`}
      >
        {contact.favorite ? "★ Favorite" : "☆ Add favorite"}
      </button>
    </article>
  );
});

export default ContactCard;
