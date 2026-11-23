import { skills } from "@/lib/profile";
import { HeartDoodle } from "./icons";

export function Marquee() {
  const row = [...skills, ...skills];
  return (
    <div className="relative -rotate-1 overflow-hidden bg-deep-gradient py-4 shadow-glow" dir="ltr">
      <div className="flex w-max animate-marquee gap-8">
        {row.map((s, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap font-script text-xl text-primary-foreground">
            {s}
            <HeartDoodle className="size-4 text-primary-glow" />
          </span>
        ))}
      </div>
    </div>
  );
}
