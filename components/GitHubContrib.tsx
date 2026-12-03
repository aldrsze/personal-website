"use client";

import { useEffect, useState } from "react";

type Day = { date: string; count: number; level: number };

const COLORS = ["#f2f2f2", "#c7c7ff", "#8a8aff", "#4444f5", "#0000ee"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const CACHE_KEY = "gh_contrib_aldrsze";
const CACHE_TTL = 3600 * 1000;

function monthPrefix(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export default function GitHubContrib() {
  const [days, setDays] = useState<Day[]>([]);
  const now = new Date();
  const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const currPrefix = monthPrefix(now);
  const prevPrefix = monthPrefix(prev);

  useEffect(() => {
    function applyData(data: { contributions?: Day[] }) {
      const list = Array.isArray(data.contributions)
        ? data.contributions.slice(-55)
        : [];
      setDays(list);
    }

    let cachedTime = 0;
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.data) {
          cachedTime = parsed.time || 0;
          applyData(parsed.data);
        }
      }
    } catch {}

    if (Date.now() - cachedTime > CACHE_TTL) {
      fetch("https://github-contributions-api.jogruber.de/v4/aldrsze?y=last")
        .then((r) => r.json())
        .then((data) => {
          applyData(data);
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data }));
          } catch {}
        })
        .catch(() => {});
    }
  }, [prevPrefix, currPrefix]);

  const cells: (Day | null)[] = days;
  const numCols = Math.ceil(cells.length / 5);

  const monthLabels: { col: number; name: string }[] = [];
  let lastMonth = -1;
  days.forEach((d, i) => {
    const dt = new Date(`${d.date}T00:00:00`);
    const m = dt.getMonth();
    if (m !== lastMonth && dt.getDate() <= 7) {
      monthLabels.push({ col: Math.floor(i / 5) + 1, name: MONTHS[m] });
      lastMonth = m;
    }
  });

  return (
    <div>
      {numCols > 0 && (
        <div
          className="grid gap-1 text-xs text-neutral-600 mt-2 mb-1"
          style={{ gridTemplateColumns: `repeat(${numCols}, 12px)` }}
        >
          {monthLabels.map((m) => (
            <span key={m.name} style={{ gridColumnStart: m.col }}>
              {m.name}
            </span>
          ))}
        </div>
      )}
      <div className="grid grid-flow-col grid-rows-5 gap-1 mb-2 w-fit">
        {cells.map((d, idx) =>
          d ? (
            <div
              key={d.date}
              title={`${d.count === 0 ? "No" : d.count} contribution${d.count === 1 ? "" : "s"} on ${new Date(`${d.date}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`}
              className="w-3 h-3 rounded-[2px]"
              style={{ backgroundColor: COLORS[d.level] || COLORS[0] }}
            />
          ) : (
            <div key={`pad-${idx}`} className="w-3 h-3" aria-hidden="true" />
          )
        )}
      </div>
      <a href="https://github.com/aldrsze" target="_blank" rel="noopener noreferrer">
        @aldrsze
      </a>
    </div>
  );
}
