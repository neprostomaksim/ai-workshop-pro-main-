import { FadeIn } from "./ui/FadeIn";
import { SectionHeading } from "./ui/SectionHeading";
import { GradientButton } from "./ui/GradientButton";
import { CountUp } from "./ui/CountUp";
import { ACCENT_BORDER, ACCENT_GLOW, SECTION_CLASS } from "./constants";

const rows = [
  { title: "ИИ-агент по продажам (разработка под ключ)", price: "от 2 200 BYN" },
  { title: "Личный ИИ-ассистент для вашего бизнеса", price: "от 2 900 BYN" },
  { title: "Индивидуальная разработка IT-продукта (vibe-coding)", price: "от 5 000 BYN" },
  { title: "Доступ к LMS-платформе со всеми материалами", price: "1 000 BYN" },
];

export function ValueCalculator() {
  return (
    <section id="pricing" className={SECTION_CLASS}>
      <div className="mx-auto max-w-[900px]">
        <SectionHeading eyebrow="Сколько это стоит на рынке?">
          Что ты получаешь — и сколько это стоит
        </SectionHeading>

        <div className="mt-16">
          {rows.map((r, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className="flex flex-col justify-between gap-2 border-t border-white/5 py-5 sm:flex-row sm:items-center">
                <span className="text-base text-neutral-300 md:text-lg">{r.title}</span>
                <span className="font-mono text-sm text-neutral-500 line-through sm:text-right">
                  {r.price}
                </span>
              </div>
            </FadeIn>
          ))}

          <FadeIn className="border-t border-white/5 py-5">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <span className="text-base text-white">Итого рыночная стоимость</span>
              <span className="font-mono text-lg text-neutral-500 line-through">11 100 BYN</span>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.2}
            className={`mt-10 rounded-lg border bg-neutral-900 px-8 py-12 text-center md:py-14 ${ACCENT_BORDER} ${ACCENT_GLOW}`}
          >
            <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">
              Твоя цена сегодня
            </p>
            <p className="mt-4 font-mono text-5xl font-medium tracking-tight text-white md:text-7xl">
              <CountUp to={890} /> BYN
            </p>
            <p className="mt-6 text-sm text-neutral-400">
              Экономия 10 210 BYN · всё включено в участие
            </p>
            <div className="mt-8">
              <GradientButton href="#cta">Занять место на воркшопе</GradientButton>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
