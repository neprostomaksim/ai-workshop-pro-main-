import { FadeIn } from "./ui/FadeIn";
import { SECTION_CLASS } from "./constants";

const pains = [
  "Отвечаешь на одни и те же вопросы клиентов по кругу — сам, вручную, каждый день",
  "Тратишь деньги на разработчиков за инструменты, которые мог бы сделать сам",
  "Рутинные задачи съедают время, которое должно уходить на рост бизнеса",
  "Видишь, как конкуренты внедряют ИИ, но не знаешь, с чего начать",
];

export function PainSection() {
  return (
    <section className={SECTION_CLASS}>
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
          <FadeIn>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-400">
              Узнаёшь себя?
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Твой бизнес всё ещё работает вручную?
            </h2>
          </FadeIn>

          <div className="divide-y divide-white/5">
            {pains.map((text, i) => (
              <FadeIn key={i} delay={i * 0.06}>
                <div className="flex gap-6 py-6">
                  <span className="shrink-0 font-mono text-sm text-neutral-500">
                    {String(i + 1).padStart(2, "0")} /
                  </span>
                  <p className="text-base leading-relaxed text-neutral-300 md:text-lg">{text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        <FadeIn className="mt-16 border-t border-white/5 pt-10">
          <p className="text-lg text-neutral-400 md:text-xl">
            После этого воркшопа — всё это останется в прошлом.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
