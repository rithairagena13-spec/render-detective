
import { useState } from "react";

function DraftEditor() {
  const [draft, setDraft] = useState("");

  return (
    <div className="mt-4 rounded-xl border border-slate-200 p-4">
      <label className="mb-2 block text-sm font-medium text-slate-700">
        Write your draft
      </label>

      <textarea
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Start writing..."
        className="min-h-28 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-emerald-600"
      />

      <p className="mt-2 text-sm text-slate-500">
        Draft length: {draft.length} characters
      </p>
    </div>
  );
}

export default function StatePreservation() {
  const [useNewKey, setUseNewKey] = useState(false);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => setUseNewKey(false)}
          className={`rounded-lg px-4 py-2 text-sm font-medium ${
            !useNewKey
              ? "bg-emerald-700 text-white"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          Keep same key
        </button>

        <button
          onClick={() => setUseNewKey(true)}
          className={`rounded-lg px-4 py-2 text-sm font-medium ${
            useNewKey
              ? "bg-emerald-700 text-white"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          Change key
        </button>
      </div>

      <DraftEditor key={useNewKey ? "new-draft" : "original-draft"} />

      <p className="mt-3 text-sm text-slate-500">
        Type something in the draft, then switch between the two buttons.
        The same key preserves the draft; changing the key resets it.
      </p>
    </div>
  );
}
