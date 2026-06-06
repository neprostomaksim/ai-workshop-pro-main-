import type { LucideIcon } from "lucide-react";
import { Bot, Brain, Code2 } from "lucide-react";
import { FadeIn } from "./ui/FadeIn";
import { SectionHeading } from "./ui/SectionHeading";
import { ACCENT_CLASS, SECTION_CLASS } from "./constants";

const cards: {
  n: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  price: string;
}[] = [
  {
    n: "01",
    icon: Bot,
    title: "ИИ-агент по продажам",
    desc: "Цифровой менеджер, который работает 24/7: отвечает на вопросы, обрабатывает заявки, квалифицирует лидов — без твоего участия",
    price: "от 2 200 BYN",
  },
  {
    n: "02",
    icon: Brain,
    title: "Личный ИИ-ассистент",
    desc: "Персональный помощник с контекстом твоего бизнеса. Делегируй ему маркетинг, аналитику и ежедневное управление",
    price: "от 2 900 BYN",
  },
  {
    n: "03",
    icon: Code2,
    title: "Твой IT-продукт на vibe-коде",
    desc: "Без единой строчки кода — создашь реальный инструмент: калькулятор, админ-панель, систему учёта — под задачи именно твоего бизнеса",
    price: "от 5 000 BYN",
  },
];

export function WhatYoullBuild() {
  return (
    <section className={SECTION_CLASS}>
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading eyebrow="Своими руками">Что ты создашь</SectionHeading>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-white/5 bg-white/5 md:grid-cols-3">
          {cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <FadeIn
                key={c.n}
                delay={i * 0.08}
                className="relative bg-[#050505] p-8 md:p-10"
              >
                <span className="pointer-events-none absolute right-6 top-4 font-display text-[80px] font-bold leading-none text-white/5 md:text-[100px]">
                  {c.n}
                </span>
                <Icon className={`relative h-6 w-6 ${ACCENT_CLASS}`} strokeWidth={1.5} />
                <h3 className="relative mt-6 font-display text-xl font-semibold text-white">
                  {c.title}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-neutral-400">
                  {c.desc}
                </p>
                <p className="relative mt-6 font-mono text-xs text-neutral-500">
                  Рыночная цена: {c.price}
                </p>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
