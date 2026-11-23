import { useState } from "react";
import { Award, Expand, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { certificates } from "@/lib/profile";
import { SectionLabel } from "./About";
import { Reveal } from "./Reveal";

type Cert = (typeof certificates)[number];

export function Certificates() {
  const [open, setOpen] = useState<Cert | null>(null);

  return (
    <section id="certificates" className="relative overflow-hidden bg-blush-glow py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="text-center">
          <SectionLabel>شهاداتي</SectionLabel>
          <h2 className="mt-4 text-4xl font-bold text-primary-deep sm:text-5xl">
            شهادات <span className="text-rose-gradient">معتمدة</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            اضغط على أي شهادة عشان تشوفها بالحجم الكامل.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          {certificates.map((c, i) => (
            <Reveal
              key={c.title}
              delay={i * 120}
              className={i === 0 ? "lg:col-span-3 lg:row-span-2" : "lg:col-span-2"}
            >
              <CertCard cert={c} onOpen={setOpen} large={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[95vh] w-[95vw] max-w-5xl overflow-auto rounded-3xl border-border bg-card p-3 sm:p-5 [&>button]:hidden">
          {open && (
            <div>
              <div className="flex items-start justify-between gap-4 px-2 pb-3">
                <div>
                  <DialogTitle className="font-display text-xl text-primary-deep">{open.title}</DialogTitle>
                  <DialogDescription className="mt-1 text-sm text-muted-foreground">
                    {open.subtitle}
                  </DialogDescription>
                </div>
                <button
                  onClick={() => setOpen(null)}
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-primary-deep transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label="إغلاق"
                >
                  <X className="size-5" />
                </button>
              </div>
              <img src={open.image} alt={open.title} className="w-full rounded-2xl" />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function CertCard({ cert, onOpen, large }: { cert: Cert; onOpen: (c: Cert) => void; large?: boolean }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(cert)}
      className="group flex h-full w-full flex-col overflow-hidden rounded-[2rem] border border-border bg-card p-3 text-start shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow"
    >
      <div className="relative flex flex-1 items-center overflow-hidden rounded-[1.5rem] bg-muted p-3">
        <div className="w-full rounded-xl bg-gold-gradient p-1.5 shadow-soft">
          <img
            src={cert.image}
            alt={cert.title}
            loading="lazy"
            className={`w-full rounded-lg object-cover object-top transition-transform duration-700 group-hover:scale-[1.04] ${large ? "aspect-[4/3]" : "aspect-[16/9]"}`}
          />
        </div>
        <span className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs font-semibold text-primary-deep opacity-0 shadow-soft transition-opacity duration-300 group-hover:opacity-100">
          <Expand className="size-3.5" />
          عرض
        </span>
      </div>
      <div className="flex items-start gap-3 px-3 pb-2 pt-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-rose-gradient text-primary-foreground">
          <Award className="size-5" />
        </span>
        <div>
          <h3 className={`font-bold text-primary-deep ${large ? "text-xl" : "text-base"}`}>{cert.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{cert.subtitle}</p>
          <span className="mt-2 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            {cert.meta}
          </span>
        </div>
      </div>
    </button>
  );
}
