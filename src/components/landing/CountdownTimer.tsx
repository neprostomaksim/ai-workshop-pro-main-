import { useEffect, useState } from "react";

function getTarget() {
  // 14 days from first render (stable per session)
  if (typeof window === "undefined") return Date.now() + 14 * 24 * 60 * 60 * 1000;
  const key = "workshop_target";
  const stored = window.localStorage.getItem(key);
  if (stored) return Number(stored);
  const t = Date.now() + 14 * 24 * 60 * 60 * 1000;
  window.localStorage.setItem(key, String(t));
  return t;
}

function diff(target: number) {
  const ms = Math.max(0, target - Date.now());
  const d = Math.floor(ms / 86_400_000);
  const h = Math.floor((ms / 3_600_000) % 24);
  const m = Math.floor((ms / 60_000) % 60);
  const s = Math.floor((ms / 1000) % 60);
  return { d, h, m, s };
}

export function CountdownTimer() {
  const [target, setTarget] = useState<number | null>(null);
  const [t, setT] = useState({ d: 14, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tg = getTarget();
    setTarget(tg);
    setT(diff(tg));
    const id = setInterval(() => setT(diff(tg)), 1000);
    return () => clearInterval(id);
  }, []);

  const cell = (n: number, label: string) => (
    <div className="flex flex-col items-center">
      <div className="glass-card min-w-[44px] rounded-lg px-2 py-1 text-center font-display text-base font-semibold tabular-nums text-white md:text-lg">
        {String(n).padStart(2, "0")}
      </div>
      <span className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  );

  return (
    <div className="flex flex-col items-end gap-1">
      <span className="text-[11px] uppercase tracking-wider text-muted-foreground">До старта осталось</span>
      <div className="flex items-center gap-1.5" suppressHydrationWarning>
        {cell(t.d, "дн")}
        {cell(t.h, "ч")}
        {cell(t.m, "мин")}
        {cell(t.s, "сек")}
      </div>
    </div>
  );
}
