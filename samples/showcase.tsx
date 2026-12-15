import { useState } from "react";

// A trail card: every Stag color in one screen.
interface Tine {
  label: string;
  length: number;
}

const MAX_TINES = 12;
const pattern = /^[a-z]+\n?$/i;

export function TrailCard({ tines, title }: { tines: Tine[]; title: string }) {
  const [open, setOpen] = useState(false);
  const total = tines.reduce((sum, tine) => sum + tine.length * 1.5, 0);

  if (total > MAX_TINES && pattern.test(title)) {
    return null;
  }

  return (
    <section className="trail-card" onClick={() => setOpen(!open)}>
      <h2>{title.toUpperCase()}</h2>
      {open && (
        <ul>
          {tines.map((tine) => (
            <li key={tine.label}>{`${tine.label}: ${tine.length}cm`}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
