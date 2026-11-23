import { MessageCircleHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { INSTAGRAM_PROFILE_URL, LINKEDIN_URL, PROFILE_NAME } from "@/lib/profile";
import { HeartDoodle, InstagramIcon, LinkedinIcon } from "./icons";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="px-5 py-24 sm:py-28">
      <Reveal>
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[3rem] bg-deep-gradient px-6 py-16 text-center text-primary-foreground shadow-glow sm:px-16 sm:py-20">
          <div className="pointer-events-none absolute inset-0 dotted-bg opacity-20" />
          <HeartDoodle className="pointer-events-none absolute -right-6 -top-6 size-40 text-primary-glow/40 animate-float" />
          <HeartDoodle className="pointer-events-none absolute -bottom-10 left-10 size-28 text-primary-glow/30 animate-float-slow" />
          <div className="relative">
            <p className="font-script text-2xl text-primary-foreground/80">Healthy You ♡</p>
            <h2 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">
              جاهز تبدأ رحلتك لصحة أفضل؟
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-primary-foreground/90">
              ابعتلي رسالة على انستجرام، وهنبدأ سوا بخطة مخصصة ليك — متاحة لك في أي وقت.
            </p>
            <div className="mt-9 flex justify-center">
              <Button asChild variant="light" size="xl">
                <a href={INSTAGRAM_PROFILE_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircleHeart />
                  ابعتلي على انستجرام
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-start">
          <div className="font-display text-xl font-bold text-primary-deep">{PROFILE_NAME}</div>
          <div className="text-sm text-muted-foreground">لصحة أفضل… وحياة أجمل وأسعد</div>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={INSTAGRAM_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="grid size-12 place-items-center rounded-full bg-rose-gradient text-primary-foreground shadow-glow transition-transform hover:-translate-y-1"
          >
            <InstagramIcon className="size-5" />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grid size-12 place-items-center rounded-full bg-rose-gradient text-primary-foreground shadow-glow transition-transform hover:-translate-y-1"
          >
            <LinkedinIcon className="size-5" />
          </a>
        </div>
        <p className="text-sm text-muted-foreground" dir="ltr">
          © {new Date().getFullYear()} Abeer Zain · Clinical Dietitian
        </p>
      </div>
    </footer>
  );
}
