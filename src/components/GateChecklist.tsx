"use client";

import { useEffect, useState } from "react";

export interface ChecklistItem {
  id: string;
  label: string;
}

export function GateChecklist({ slug, items }: { slug: string; items: ChecklistItem[] }) {
  const key = `gamedayrules:checklist:${slug}`;
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setChecked(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, [key]);

  function update(next: Record<string, boolean>) {
    setChecked(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }

  const done = items.filter((i) => checked[i.id]).length;

  return (
    <div className="rounded-md border-2 border-ink bg-white p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="text-sm font-bold uppercase tracking-wide text-neutral-700">
          {done} of {items.length} checked
        </p>
        <button type="button" onClick={() => update({})} className="text-xs font-bold uppercase underline">
          Reset
        </button>
      </div>
      <div className="mb-3 h-2 w-full overflow-hidden rounded bg-neutral-200" aria-hidden>
        <div className="h-full bg-green-600 transition-all" style={{ width: `${(done / Math.max(items.length, 1)) * 100}%` }} />
      </div>
      <ul className="divide-y divide-line">
        {items.map((i) => (
          <li key={i.id}>
            <label className="flex cursor-pointer items-start gap-3 py-2.5">
              <input
                type="checkbox"
                checked={!!checked[i.id]}
                onChange={(e) => update({ ...checked, [i.id]: e.target.checked })}
                className="mt-0.5 h-5 w-5 shrink-0 accent-green-700"
              />
              <span className={`text-[15px] ${checked[i.id] ? "text-neutral-500 line-through" : ""}`}>{i.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
