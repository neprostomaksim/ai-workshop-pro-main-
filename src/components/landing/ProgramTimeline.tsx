import { FadeIn } from "./ui/FadeIn";
import { SectionHeading } from "./ui/SectionHeading";
import { ACCENT_CLASS, SECTION_CLASS } from "./constants";

const items = [
  { time: "10:00 – 11:30", title: "Фундамент: промпт-инжиниринг", desc: "Разбираем логику ИИ. Учимся ставить задачи так, чтобы нейросеть работала как чёткий алгоритм. Знакомство с LMS-платформой." },
  { time: "11:30 – 13:00", title: "Фронтлайн: ИИ-агент по продажам", desc: "Собираем цифрового менеджера. Настраиваем агента, который 24/7 обрабатывает заявки и общается с клиентами — без тебя." },
  { time: "13:00 – 14:00", title: "Обед и нетворкинг", desc: "Перезагрузка, обмен идеями, живое общение с предпринимателями.", muted: true },
  { time: "14:00 – 15:30", title: "Бэкофис: личный ИИ-ассистент", desc: "Создаём персонального помощника с контекстом твоего бизнеса. Делегируем рутину: маркетинг, аналитика, управление." },
  { time: "15:30 – 16:00", title: "Кофе-брейк", desc: "Короткая пауза перед главным этапом.", muted: true },
  { time: "16:00 – 20:00", title: "Мастерская: разработка продукта (vibe-coding)", desc: "4-часовой практический марафон. Ты разработаешь индивидуальный IT-инструмент под задачи именно твоего бизнеса — без единой строчки кода.", main: true },
];

export function ProgramTimeline() {
  return (
    <section id="program" className={SECTION_CLASS}>
      <div className="mx-auto max-w-[900px]">
        <SectionHeading eyebrow="Программа">10 часов до готовой системы</SectionHeading>

        <div className="mt-16">
          {items.map((it, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className="grid grid-cols-1 gap-3 border-t border-white/5 py-8 md:grid-cols-[140px_1fr] md:gap-10">
                <div
                  className={`font-mono text-sm ${
                    it.muted ? "text-neutral-600" : "text-neutral-400"
                  }`}
                >
                  {it.time}
                </div>
                <div>
                  <h3
                    className={`font-display text-lg font-semibold md:text-xl ${
                      it.muted ? "text-neutral-500" : "text-white"
                    }`}
                  >
                    {it.title}
                    {it.main && (
                      <span className={`ml-3 text-xs font-normal uppercase tracking-wider ${ACCENT_CLASS}`}>
                        · главный блок
                      </span>
                    )}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed md:text-base ${
                      it.muted ? "text-neutral-600" : "text-neutral-400"
                    }`}
                  >
                    {it.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
