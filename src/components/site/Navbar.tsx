import { useEffect, useState } from "react";
import { MessageCircleHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { INSTAGRAM_PROFILE_URL, PROFILE_NAME } from "@/lib/profile";
import { cn } from "@/lib/utils";

const links = [
  { href: "#about", label: "عني" },
  { href: "#journey", label: "رحلتي" },
  { href: "#services", label: "خدماتي" },
  { href: "#certificates", label: "شهاداتي" },
  { href: "#reviews", label: "ريفيو" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6",
          scrolled ? "glass shadow-soft border border-border" : "border border-transparent",
        )}
      >
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-full bg-rose-gradient font-script text-lg text-primary-foreground shadow-glow">
            A
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold text-primary-deep">
              {PROFILE_NAME}
            </span>
            <span className="block font-script text-xs text-muted-foreground">
              Clinical Dietitian
            </span>
          </span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-primary-deep"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Button asChild variant="hero" size="sm" className="h-10 px-5">
          <a href={INSTAGRAM_PROFILE_URL} target="_blank" rel="noopener noreferrer">
            <MessageCircleHeart />
            تواصل معايا
          </a>
        </Button>
      </nav>
    </header>
  );
}
