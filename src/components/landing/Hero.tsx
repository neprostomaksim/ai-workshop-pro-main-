import { Calendar, Users, Wallet } from "lucide-react";
import { FadeIn } from "./ui/FadeIn";
import { GradientButton } from "./ui/GradientButton";
import { INSTAGRAM_URL } from "./constants";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden border-b border-white/5"
    >
      {/* Background */}
      <div className="absolute inset-0" aria-hidden>
        <img
          src="/images/hero/hero-bg.png"
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/65 to-[#050505] mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/55" />
      </div>

      {/* Content — centered */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-col items-center justify-center px-5 py-28 text-center md:px-8">
        <FadeIn>
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-medium uppercase tracking-[0.25em] text-neutral-400">
            <span>Воркшоп-практикум</span>
            <span className="text-neutral-600" aria-hidden>
              |
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-neutral-400">Ближайший поток:</span>
              <Calendar className="h-3.5 w-3.5 text-white" strokeWidth={1.5} />
              <span className="font-medium text-white">9 июня</span>
            </span>
          </p>
        </FadeIn>

        <FadeIn delay={0.08}>
          <h1 className="mt-6 max-w-4xl font-display text-[32px] font-semibold leading-[1.08] tracking-tight text-white md:text-[52px] lg:text-[58px]">
            Внедри 3 ИИ-инструмента для автоматизации своего бизнеса за 10 часов
          </h1>
        </FadeIn>

        <FadeIn delay={0.16} className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-neutral-400">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-neutral-500" strokeWidth={1.5} />
              10:00 – 20:00 · один день
            </span>
            <span className="hidden h-4 w-px bg-white/10 sm:block" aria-hidden />
            <span className="inline-flex items-center gap-2">
              <Wallet className="h-4 w-4 text-neutral-500" strokeWidth={1.5} />
              890 BYN
            </span>
            <span className="hidden h-4 w-px bg-white/10 sm:block" aria-hidden />
            <span className="inline-flex items-center gap-2">
              <Users className="h-4 w-4 text-neutral-500" strokeWidth={1.5} />
              12 мест из 30
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={0.24} className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <GradientButton href="#cta">Занять место</GradientButton>
          <GradientButton
            href={INSTAGRAM_URL}
            variant="ghost"
            target="_blank"
            rel="noopener noreferrer"
            showArrow
          >
            Связаться с нами
          </GradientButton>
        </FadeIn>
      </div>
    </section>
  );
}
