import { Check } from "lucide-react";
import { FadeIn } from "./ui/FadeIn";
import { GradientButton } from "./ui/GradientButton";
import { ACCENT_CLASS, SECTION_CLASS } from "./constants";

const perks = [
  "LMS-платформа включена",
  "Практика с первой минуты",
  "Заберёшь готовые инструменты",
];

export function FinalCta() {
  return (
    <section id="cta" className={`${SECTION_CLASS} py-28 md:py-36`}>
      <div className="mx-auto max-w-[800px] text-center">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">
            Осталось 12 мест из 30
          </p>
        </FadeIn>

        <FadeIn delay={0.08}>
          <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white md:text-[44px] md:leading-tight">
            890 BYN — и через 10 часов у тебя готовая ИИ-система
          </h2>
        </FadeIn>

        <FadeIn delay={0.16}>
          <p className="mx-auto mt-5 max-w-xl text-base text-neutral-400 md:text-lg">
            Вместо месяцев изучения, тысяч на разработчиков и рутины каждый день
          </p>
        </FadeIn>

        <FadeIn delay={0.24} className="mt-10">
          <GradientButton href="#cta">Занять своё место</GradientButton>
        </FadeIn>

        <FadeIn delay={0.32} className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {perks.map((p) => (
            <span key={p} className="inline-flex items-center gap-2 text-sm text-neutral-400">
              <Check className={`h-4 w-4 ${ACCENT_CLASS}`} strokeWidth={1.5} />
              {p}
            </span>
          ))}
        </FadeIn>

        <FadeIn delay={0.4}>
          <p className="mt-10 text-xs uppercase tracking-wider text-neutral-600">
            Дата уточняется · 10:00 – 20:00
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
