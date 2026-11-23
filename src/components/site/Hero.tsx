import { Award, GraduationCap, MessageCircleHeart } from "lucide-react";
import portrait from "@/assets/abeer-portrait.jpg";
import { Button } from "@/components/ui/button";
import { INSTAGRAM_PROFILE_URL, LINKEDIN_URL, PROFILE_NAME } from "@/lib/profile";
import { HeartDoodle, InstagramIcon, LinkedinIcon } from "./icons";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-blush-glow pt-32 pb-20 sm:pt-36 lg:pb-28">
      <div className="pointer-events-none absolute inset-0 dotted-bg opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-primary-glow/40 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute bottom-0 right-0 size-80 rounded-full bg-blush/60 blur-3xl animate-float" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_1fr]">
        {/* Text */}
        <div className="text-center lg:text-start">
          <div className="reveal is-visible inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-4 py-1.5 text-sm font-medium text-primary-deep backdrop-blur">
            أخصائية تغذية علاجية · Online Dietitian Clinic
          </div>

          <h1 className="mt-6 text-5xl font-bold leading-[1.15] text-primary-deep sm:text-6xl lg:text-7xl">
            {PROFILE_NAME}
            <span className="mt-2 block font-script text-3xl font-normal text-rose-gradient sm:text-4xl">
              Abeer Zain Nabawy
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-loose text-muted-foreground lg:mx-0">
            مش محتاج تروح للعيادة! خطة غذائية معمولة{" "}
            <span className="font-semibold text-primary">على مقاسك</span>، ومتابعة حقيقية خطوة بخطوة
            — وأنت في مكانك.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Button asChild variant="hero" size="xl">
              <a href={INSTAGRAM_PROFILE_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircleHeart />
                احجز استشارتك الآن
              </a>
            </Button>
            <Button asChild variant="soft" size="xl">
              <a href="#certificates">
                <Award />
                شهاداتي
              </a>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-2xl bg-card shadow-card">
                <GraduationCap className="size-6 text-primary" />
              </span>
              <div className="text-start leading-tight">
                <div className="font-display font-bold text-primary-deep">جامعة المنصورة</div>
                <div className="text-sm text-muted-foreground">امتياز مع مرتبة الشرف</div>
              </div>
            </div>
            <span className="hidden h-10 w-px bg-border sm:block" />
            <div className="flex items-center gap-2">
              <a
                href={INSTAGRAM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid size-11 place-items-center rounded-full bg-card text-primary shadow-card transition-transform hover:-translate-y-1"
              >
                <InstagramIcon className="size-5" />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid size-11 place-items-center rounded-full bg-card text-primary shadow-card transition-transform hover:-translate-y-1"
              >
                <LinkedinIcon className="size-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-x-6 -bottom-4 top-10 arch bg-rose-gradient opacity-90 shadow-glow" />
          <div className="relative arch overflow-hidden border-[6px] border-card shadow-soft">
            <img
              src={portrait}
              alt="Dr. Abeer Zain — Clinical Dietitian"
              className="aspect-[532/770] w-full object-cover"
              loading="eager"
            />
          </div>

          {/* rotating badge */}
          <div className="absolute -top-4 -left-4 size-28 sm:-left-8 sm:size-32">
            <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow text-primary-deep">
              <defs>
                <path id="circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <circle cx="50" cy="50" r="48" className="fill-card" />
              <text className="fill-current font-script text-[10.5px] tracking-[2px]" direction="ltr">
                <textPath href="#circle">Healthy You • Better Life • Clinical Nutrition •</textPath>
              </text>
            </svg>
            <HeartDoodle className="absolute inset-0 m-auto size-9 text-primary animate-heartbeat" />
          </div>

          <div className="glass absolute -right-2 bottom-24 rounded-2xl border border-border px-4 py-3 shadow-soft animate-float sm:-right-10">
            <div className="font-display text-2xl font-bold text-primary">+2</div>
            <div className="text-xs text-muted-foreground">سنين خبرة أونلاين</div>
          </div>
          <div className="glass absolute -left-2 bottom-6 flex items-center gap-2 rounded-2xl border border-border px-4 py-3 shadow-soft animate-float-slow sm:-left-10">
            <span className="grid size-9 place-items-center rounded-full bg-gold-gradient">
              <Award className="size-5 text-primary-foreground" />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-bold text-primary-deep">بامتياز</div>
              <div className="text-xs text-muted-foreground">مع مرتبة الشرف</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
