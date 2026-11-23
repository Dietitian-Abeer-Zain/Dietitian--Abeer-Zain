import {
  Calculator,
  ClipboardList,
  Lightbulb,
  Stethoscope,
  TrendingUp,
  Video,
  type LucideIcon,
} from "lucide-react";
import { services, skills } from "@/lib/profile";
import { SectionLabel } from "./About";
import { Reveal } from "./Reveal";

const iconMap: Record<(typeof services)[number]["icon"], LucideIcon> = {
  video: Video,
  clipboard: ClipboardList,
  calculator: Calculator,
  stethoscope: Stethoscope,
  trending: TrendingUp,
  lightbulb: Lightbulb,
};

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="text-center">
          <SectionLabel>خدماتي</SectionLabel>
          <h2 className="mt-4 text-4xl font-bold text-primary-deep sm:text-5xl">
            إزاي <span className="text-rose-gradient">أقدر أساعدك؟</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 3) * 100}>
                <article className="group relative h-full overflow-hidden rounded-[2rem] border border-border bg-card p-7 shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-primary/40">
                  <div className="pointer-events-none absolute -left-10 -top-10 size-32 rounded-full bg-secondary transition-transform duration-700 group-hover:scale-[2.6]" />
                  <div className="relative">
                    <span className="grid size-14 place-items-center rounded-2xl bg-rose-gradient text-primary-foreground shadow-glow transition-transform duration-500 group-hover:rotate-6">
                      <Icon className="size-7" />
                    </span>
                    <h3 className="mt-6 text-xl font-bold text-primary-deep">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{s.text}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-16">
          <div className="rounded-[2rem] border border-dashed border-primary/30 bg-secondary/50 p-8">
            <h3 className="text-center text-lg font-bold text-primary-deep">مهارات إكلينيكية</h3>
            <div className="mt-5 flex flex-wrap justify-center gap-2" dir="ltr">
              {skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-primary-deep transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
