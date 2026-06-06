import { ArrowDown } from "lucide-react";
import { FadeIn } from "./ui/FadeIn";
import { CountUp } from "./ui/CountUp";
import { SECTION_CLASS } from "./constants";

export function SpeedValue() {
  return (
    <section className={SECTION_CLASS}>
      <div className="mx-auto max-w-[900px] text-center">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">
            Скорость = ценность
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
            Почему 10 часов, а не 90?
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} className="mt-16 flex flex-col items-center gap-10">
          <div>
            <div
              className="font-mono font-medium leading-none text-neutral-700"
              style={{ fontSize: "clamp(72px, 14vw, 140px)" }}
            >
              <CountUp to={90} />
            </div>
            <p className="mt-2 text-sm text-neutral-500">часов самостоятельного изучения</p>
          </div>

          <ArrowDown className="h-5 w-5 text-neutral-600" strokeWidth={1.5} />

          <div>
            <div
              className="font-mono font-medium leading-none text-white"
              style={{ fontSize: "clamp(72px, 14vw, 140px)" }}
            >
              <CountUp to={10} />
            </div>
            <p className="mt-2 text-sm text-neutral-400">часов на воркшопе — и ты уже внедрил</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="mx-auto mt-14 max-w-2xl text-base leading-relaxed text-neutral-400 md:text-lg">
          Мы убрали всё лишнее. Только практика, только инструменты, которые сразу работают.
          Ты уходишь с воркшопа с готовыми системами — не с теорией в голове.
        </FadeIn>
      </div>
    </section>
  );
}
