import { Minus, Plus } from "lucide-react";
import { FadeIn } from "./ui/FadeIn";
import { SectionHeading } from "./ui/SectionHeading";
import { ACCENT_CLASS, SECTION_CLASS } from "./constants";

const before = [
  "Вручную отвечаешь клиентам часами",
  "Платишь разработчикам за простые инструменты",
  "Тратишь 90+ часов, чтобы разобраться в ИИ",
  "Рутина съедает фокус и энергию",
  "Смотришь, как конкуренты автоматизируются",
];

const after = [
  "ИИ-агент обрабатывает заявки 24/7 без тебя",
  "Создаёшь инструменты сам за часы, не недели",
  "За 10 часов — полная рабочая система автоматизации",
  "Фокус на росте, а не на операционке",
  "Ты уже на шаг впереди — с работающим ИИ в бизнесе",
];

function Column({
  title,
  items,
  variant,
}: {
  title: string;
  items: string[];
  variant: "before" | "after";
}) {
  const isAfter = variant === "after";
  return (
    <div>
      <h3
        className={`mb-8 text-xs font-medium uppercase tracking-[0.25em] ${
          isAfter ? "text-white" : "text-neutral-500"
        }`}
      >
        {title}
      </h3>
      <ul>
        {items.map((t, i) => (
          <FadeIn key={i} delay={i * 0.05}>
            <li className="flex gap-4 border-t border-white/5 py-5 first:border-t-0">
              {isAfter ? (
                <Plus className={`mt-0.5 h-4 w-4 shrink-0 ${ACCENT_CLASS}`} strokeWidth={1.5} />
              ) : (
                <Minus className="mt-0.5 h-4 w-4 shrink-0 text-neutral-600" strokeWidth={1.5} />
              )}
              <span
                className={`text-base leading-relaxed md:text-lg ${
                  isAfter ? "text-white" : "text-neutral-500"
                }`}
              >
                {t}
              </span>
            </li>
          </FadeIn>
        ))}
      </ul>
    </div>
  );
}

export function BeforeAfter() {
  return (
    <section className={SECTION_CLASS}>
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading eyebrow="До и после">Как изменится твой день</SectionHeading>

        <div className="mt-16 grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-20">
          <Column title="Сейчас" items={before} variant="before" />
          <Column title="После воркшопа" items={after} variant="after" />
        </div>
      </div>
    </section>
  );
}
