import { journey } from "@/lib/profile";
import { SectionLabel } from "./About";
import { Reveal } from "./Reveal";

export function Journey() {
  return (
    <section id="journey" className="relative overflow-hidden bg-muted/60 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 dotted-bg opacity-30" />
      <div className="relative mx-auto max-w-4xl px-5">
        <Reveal className="text-center">
          <SectionLabel>رحلتي</SectionLabel>
          <h2 className="mt-4 text-4xl font-bold text-primary-deep sm:text-5xl">
            خبرة <span className="text-rose-gradient">علمية وعملية</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            من أقسام التغذية في المستشفيات، لحد المتابعة أونلاين مع عملاء حقيقيين.
          </p>
        </Reveal>

        <ol className="relative mt-16 space-y-10 before:absolute before:inset-y-2 before:right-5 before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-primary-glow before:to-transparent sm:before:right-1/2">
          {journey.map((j, i) => (
            <Reveal as="li" key={j.title} delay={i * 80} className="relative">
              <div className={`sm:flex ${i % 2 ? "sm:flex-row-reverse" : ""}`}>
                <span className="absolute right-5 top-6 z-10 size-4 translate-x-1/2 rounded-full border-4 border-card bg-primary shadow-glow sm:right-1/2" />
                <div className="mr-14 sm:mr-0 sm:w-1/2 sm:px-10">
                  <div className="rounded-3xl border border-border bg-card p-6 shadow-card transition-transform duration-500 hover:-translate-y-1">
                    <span className="inline-block rounded-full bg-rose-gradient px-3 py-1 font-display text-sm font-bold text-primary-foreground">
                      {j.year}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-primary-deep">{j.title}</h3>
                    <p className="mt-1 text-sm font-medium text-primary">{j.place}</p>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{j.text}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal as="li" className="relative">
            <span className="absolute right-5 top-6 z-10 size-4 translate-x-1/2 rounded-full border-4 border-card bg-sage sm:hidden" />
            <div className="mr-14 sm:mx-auto sm:mr-auto sm:w-1/2 sm:px-10 sm:pt-0">
              <div className="rounded-3xl bg-sage p-6 text-sage-foreground shadow-soft">
                <span className="text-sm opacity-80">من سنتين وحتى الآن</span>
                <h3 className="mt-2 text-xl font-bold">عيادة تغذية أونلاين على انستجرام</h3>
                <p className="mt-2 leading-relaxed opacity-90">
                  خطط غذائية مخصصة، حساب سعرات وماكروز، توعية غذائية، ومتابعة مستمرة مع تقييمات
                  إيجابية من العملاء.
                </p>
              </div>
            </div>
          </Reveal>
        </ol>
      </div>
    </section>
  );
}
