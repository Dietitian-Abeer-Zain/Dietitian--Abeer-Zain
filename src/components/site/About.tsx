import { GraduationCap, HeartPulse, Quote } from "lucide-react";
import { ABOUT_DESCRIPTION, stats } from "@/lib/profile";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <Reveal>
            <SectionLabel>عني</SectionLabel>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-primary-deep sm:text-5xl">
              أكلك الصح… <span className="text-rose-gradient">هو أول علاج</span>
            </h2>
            <p dir="ltr" className="mt-6 text-start text-lg leading-loose text-muted-foreground">
              {ABOUT_DESCRIPTION}
            </p>

            <figure className="relative mt-8 rounded-3xl border border-border bg-card p-6 shadow-card">
              <Quote className="absolute -top-4 right-6 size-9 rounded-full bg-rose-gradient p-2 text-primary-foreground" />
              <blockquote className="font-display text-xl leading-relaxed text-primary-deep">
                هدفي إنك تعيش بصحة أفضل… وحياة أجمل وأسعد.
              </blockquote>
            </figure>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-deep-gradient p-8 text-primary-foreground shadow-glow sm:p-10">
              <div className="pointer-events-none absolute -top-16 -left-16 size-56 rounded-full bg-primary-glow/40 blur-2xl" />
              <div className="pointer-events-none absolute inset-0 dotted-bg opacity-20" />
              <div className="relative">
                <span className="grid size-16 place-items-center rounded-2xl bg-card/15 backdrop-blur">
                  <GraduationCap className="size-8" />
                </span>
                <p className="mt-6 text-sm tracking-widest text-primary-foreground/80">EDUCATION</p>
                <h3 className="mt-2 text-3xl font-bold">جامعة المنصورة</h3>
                <p className="mt-2 text-lg text-primary-foreground/90">بكالوريوس التغذية العلاجية</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-gold-gradient px-4 py-1.5 text-sm font-bold text-primary-deep">
                    امتياز مع مرتبة الشرف
                  </span>
                  <span className="rounded-full border border-primary-foreground/30 px-4 py-1.5 text-sm">
                    دفعة 2026
                  </span>
                </div>
                <div className="mt-8 flex items-center gap-3 border-t border-primary-foreground/20 pt-6 text-primary-foreground/90">
                  <HeartPulse className="size-5" />
                  <span>Clinical Nutrition & Dietetics Graduate</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div className="group h-full rounded-3xl border border-border bg-card p-6 text-center shadow-card transition-transform duration-500 hover:-translate-y-1.5">
                <div className="flex items-baseline justify-center gap-1.5" dir="ltr">
                  <span className="font-display text-4xl font-bold text-rose-gradient sm:text-5xl">{s.value}</span>
                  <span className="text-sm font-semibold text-primary">{s.suffix}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold text-secondary-foreground">
      <span className="size-1.5 rounded-full bg-primary" />
      {children}
    </span>
  );
}
