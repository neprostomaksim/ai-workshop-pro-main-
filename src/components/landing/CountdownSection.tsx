import { useEffect, useState } from "react";
import { FadeIn } from "./ui/FadeIn";
import { SECTION_CLASS } from "./constants";

function getTarget() {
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

export function CountdownSection() {
  const [t, setT] = useState({ d: 14, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tg = getTarget();
    setT(diff(tg));
    const id = setInterval(() => setT(diff(tg)), 1000);
    return () => clearInterval(id);
  }, []);

  const unit = (value: number, label: string) => (
    <div className="flex flex-col items-center gap-2">
      <div
        className="font-mono text-5xl font-medium tabular-nums text-white md:text-7xl"
        suppressHydrationWarning
      >
        {String(value).padStart(2, "0")}
      </div>
      <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">{label}</span>
    </div>
  );

  return (
    <section id="countdown" className={`${SECTION_CLASS} py-16 md:py-20`}>
      <div className="mx-auto max-w-[1200px] text-center">
        <FadeIn>
          <p className="mb-10 text-xs font-medium uppercase tracking-[0.25em] text-neutral-400">
            До старта воркшопа осталось
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div
            className="flex flex-wrap items-start justify-center gap-8 md:gap-14"
            suppressHydrationWarning
          >
            {unit(t.d, "дней")}
            {unit(t.h, "часов")}
            {unit(t.m, "минут")}
            {unit(t.s, "секунд")}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
