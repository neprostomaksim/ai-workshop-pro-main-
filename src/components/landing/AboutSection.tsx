import { FadeIn } from "./ui/FadeIn";
import { SECTION_CLASS } from "./constants";

export function AboutSection() {
  return (
    <section id="about" className={SECTION_CLASS}>
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-20">
          <FadeIn>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/5">
              <img
                src="/images/about/team-photo.png"
                alt="Команда M.A.I.N community"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-400">
              О нас
            </p>
            <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white md:text-4xl">
              M.AI.N community — крупнейшее ИИ-сообщество в Беларуси
            </h2>
            <p className="mt-6 text-base leading-relaxed text-neutral-400 md:text-lg">
              Мы практики, которые делают технологии рабочим инструментом. Наша
              команда системно внедряет нейросети в средний и крупный бизнес. От
              разработки ИИ-агентов до полного корпоративного обучения команд: мы
              показываем, как искусственный интеллект экономит время и увеличивает
              прибыль в реальных проектах.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-white/5 bg-white/5">
              {[
                { value: "1500+", label: "участников" },
                { value: "50+", label: "внедрений ИИ" },
                { value: "98%", label: "довольных клиентов" },
              ].map((stat, i) => (
                <div key={i} className="bg-[#050505] px-3 py-5 text-center">
                  <div className="font-mono text-xl font-medium text-white md:text-2xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-neutral-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
