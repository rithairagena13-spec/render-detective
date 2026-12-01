
import { useState } from "react";

function StudentList() {
  console.log("StudentList rendered");

  return (
    <div className="mt-4 rounded-xl bg-slate-100 p-4">
      <h3 className="font-semibold text-slate-800">Student List</h3>
      <ul className="mt-2 list-inside list-disc text-sm text-slate-600">
        <li>Alice</li>
        <li>Brian</li>
        <li>Clara</li>
      </ul>
    </div>
  );
}

export default function RenderCounter() {
  const [count, setCount] = useState(0);

  console.log("RenderCounter rendered");

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">Parent counter</p>
          <p className="text-3xl font-bold text-emerald-700">{count}</p>
        </div>

        <button
          onClick={() => setCount((previous) => previous + 1)}
          className="rounded-lg bg-emerald-700 px-5 py-2.5 font-medium text-white hover:bg-emerald-800"
        >
          Increase counter
        </button>
      </div>

      <StudentList />

      <p className="mt-4 text-sm text-slate-500">
        Open the browser Console and click the button. Notice that both
        components render again.
      </p>
    </div>
  );
}
